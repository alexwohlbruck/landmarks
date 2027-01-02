/**
 * What a pull request could do besides add models.
 *
 * A model PR is hundreds of files nobody reads line by line. This sorts them:
 * catalog JSON, self-contained GLBs and generators that only do geometry need
 * no reading for safety; anything else is listed for a person to read.
 *
 * Generators are held to an allow-list, not searched for bad words: a name
 * that isn't listed below is reported, whatever it is. That makes hiding
 * things hard, not impossible, so it is a review aid and not a sandbox.
 *
 * Nothing here runs, imports or checks out what it is given.
 */
import ts from 'typescript'

export type Finding = { line?: number; what: string }

/** Where a model PR's files go. Everything else is for a person to read. */
const MODEL_FILES = [
  /^catalog\/(landmarks|models|places|roadways)\/[a-z0-9-]+\.json$/,
  /^models\/[a-z0-9-]+(\.[a-z0-9-]+)?\.glb$/,
  /^generators\/[a-z0-9-]+\.(ts|json)$/,
  /^web\/replacement-footprints\.json$/, // outlines tools/replacement-footprints.ts collects
]
export const isModelFile = (path: string) => MODEL_FILES.some(re => re.test(path))

const MAX_BYTES = { glb: 8e6, ts: 1e6, json: 15e6 }

/** Globals a generator may use freely. */
const GLOBALS = new Set(`undefined NaN Infinity isFinite isNaN parseInt parseFloat Math Number String Boolean Array Map Set WeakMap WeakSet
  JSON Error RangeError TypeError URL console performance DataView TextEncoder TextDecoder Buffer ArrayBuffer Float32Array Float64Array
  Int8Array Int16Array Int32Array Uint8Array Uint16Array Uint32Array`.split(/\s+/))
/** Globals of which only these members may be used, and only by name. */
const MEMBERS: Record<string, string[]> = {
  Object: ['values', 'keys', 'entries', 'fromEntries', 'assign', 'freeze', 'is'],
  process: ['env', 'argv', 'exit'],
  Bun: ['write', 'argv'],
  'import.meta': ['main', 'url', 'dir', 'path'],
}
/** What may be imported from outside generators/. */
const IMPORTS: Record<string, string[]> = {
  'node:fs': ['writeFileSync', 'mkdirSync'],
  'node:path': ['join'],
  'node:zlib': ['inflateSync', 'deflateSync'],
  three: ['ShapeUtils', 'Vector2', 'Shape'],
  'polygon-clipping': ['default'],
}
/** The ways from any value to the Function constructor, which runs text as code. */
const REFLECTION = /^(constructor|prototype|__proto__|__defineGetter__|__defineSetter__|__lookupGetter__|__lookupSetter__)$/
/** Characters that show a reviewer something other than what runs. */
const INVISIBLE = /[\u202a-\u202e\u2066-\u2069\u200b\u200e\u200f\u2060\ufeff]/

/** What generators do that building geometry doesn't need, by path. One program for all of them, as making one is most of the work. */
export function checkGenerators(files: Map<string, string>): Map<string, Finding[]> {
  // moduleDetection keeps one file's names out of another's. No library and
  // no imports are loaded, so a name without a symbol is a global.
  const options: ts.CompilerOptions = { noLib: true, noResolve: true, target: ts.ScriptTarget.ESNext, types: [], moduleDetection: ts.ModuleDetectionKind.Force }
  const program = ts.createProgram([...files.keys()], options, {
    getSourceFile: (name, opts) => (files.has(name) ? ts.createSourceFile(name, files.get(name)!, opts, true, ts.ScriptKind.TS) : undefined),
    fileExists: name => files.has(name), readFile: () => undefined,
    getDefaultLibFileName: () => '', getCurrentDirectory: () => '', getCanonicalFileName: n => n, useCaseSensitiveFileNames: () => true,
    getNewLine: () => '\n', writeFile: () => {},
  })
  const checker = program.getTypeChecker()
  return new Map([...files.keys()].map(path => [path, checkSource(program.getSourceFile(path)!, checker)]))
}

function checkSource(source: ts.SourceFile, checker: ts.TypeChecker): Finding[] {
  const findings: Finding[] = []
  const report = (node: ts.Node, what: string) => {
    const line = source.getLineAndCharacterOfPosition(node.getStart()).line + 1
    if (!findings.some(f => f.line === line && f.what === what)) findings.push({ line, what })
  }
  const symbolOf = (id: ts.Identifier) =>
    ts.isShorthandPropertyAssignment(id.parent) ? checker.getShorthandAssignmentValueSymbol(id.parent) : checker.getSymbolAtLocation(id)
  /** Names of node:fs writers in this file, by symbol. */
  const writers = new Map<ts.Symbol, string>()

  /** The string an expression makes; '\0' stands for a part only known when it runs. */
  const textOf = (node: ts.Expression, depth = 0): string => {
    if (depth > 12) return '\0'
    const go = (n: ts.Expression) => textOf(n, depth + 1)
    if (ts.isStringLiteralLike(node)) return node.text
    // Whoever runs it chooses these, so they count as a path in models/.
    if (/^(process\.env\.\w+|(process|Bun)\.argv\[\d+\])!?$/.test(node.getText())) return 'models'
    if (ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node) || ts.isAsExpression(node)) return go(node.expression)
    if (ts.isTemplateExpression(node)) return node.head.text + node.templateSpans.map(s => go(s.expression) + s.literal.text).join('')
    if (ts.isBinaryExpression(node)) {
      if (node.operatorToken.kind === ts.SyntaxKind.PlusToken) return go(node.left) + go(node.right)
      // `process.argv[2] ?? file`: the file is what it writes by default.
      if ([ts.SyntaxKind.QuestionQuestionToken, ts.SyntaxKind.BarBarToken].includes(node.operatorToken.kind) && /^(process\.(argv|env)|Bun\.argv)\b/.test(node.left.getText())) return go(node.right)
    }
    if (ts.isNewExpression(node) && node.expression.getText() === 'URL' && node.arguments?.[1]?.getText() === 'import.meta.url') return 'generators/' + go(node.arguments[0])
    if (ts.isPropertyAccessExpression(node)) {
      if (node.name.text === 'pathname') return go(node.expression)
      if (node.getText() === 'import.meta.dir') return 'generators'
    }
    if (ts.isCallExpression(node) && node.expression.getText() === 'join') return node.arguments.map(go).join('/')
    if (ts.isIdentifier(node)) {
      const d = symbolOf(node)?.valueDeclaration
      if (d && ts.isVariableDeclaration(d) && d.initializer && d.parent.flags & ts.NodeFlags.Const) return go(d.initializer)
    }
    return '\0'
  }
  const checkWrite = (call: ts.CallExpression, name: string) => {
    const target = call.arguments[0] ? textOf(call.arguments[0]) : '\0'
    if (!/^(generators\/+(\.\/)?\.\.\/)?models(\/(?!.*\.\.)|$)/.test(target)) report(call, `${name} to a path that isn't plainly in models/`)
  }

  const globalUse = (node: ts.Node, name: string) => {
    const parent = node.parent
    const allowed = MEMBERS[name]
    if (!allowed) return GLOBALS.has(name) ? undefined : report(node, `uses ${name}`)
    if (!(ts.isPropertyAccessExpression(parent) && parent.expression === node)) return report(node, `uses ${name} other than as ${name}.<name>`)
    const member = parent.name.text
    if (!allowed.includes(member)) return report(node, `uses ${name}.${member}`)
    if (name === 'Bun' && member === 'write' && !(ts.isCallExpression(parent.parent) && parent.parent.expression === parent)) report(node, 'passes Bun.write around')
    else if (name === 'Bun' && member === 'write') checkWrite(parent.parent as ts.CallExpression, 'Bun.write')
  }

  const checkImport = (node: ts.ImportDeclaration | ts.ExportDeclaration) => {
    if (!node.moduleSpecifier) return
    const from = (node.moduleSpecifier as ts.StringLiteral).text
    if (/^\.\/[a-z0-9-]+(\.json|\.ts)?$/.test(from)) return
    const allowed = Object.hasOwn(IMPORTS, from) ? IMPORTS[from] : undefined
    if (!allowed) return report(node, `imports ${JSON.stringify(from)}`)
    if (ts.isExportDeclaration(node)) return report(node, `re-exports ${from}`)
    const clause = node.importClause
    if (!clause || clause.isTypeOnly) { if (!clause) report(node, `imports ${from} for its side effects`); return }
    if (clause.name && !allowed.includes('default')) report(node, `imports all of ${from}`)
    if (clause.namedBindings && ts.isNamespaceImport(clause.namedBindings)) report(node, `imports all of ${from}`)
    else for (const e of clause.namedBindings && ts.isNamedImports(clause.namedBindings) ? clause.namedBindings.elements : []) {
      const name = (e.propertyName ?? e.name).text
      if (!e.isTypeOnly && !allowed.includes(name)) report(e, `imports ${name} from ${from}`)
      if (from === 'node:fs') writers.set(checker.getSymbolAtLocation(e.name)!, name)
    }
  }

  const visit = (node: ts.Node): void => {
    if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node) || (ts.isTypeNode(node) && !ts.isExpressionWithTypeArguments(node))) return
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return checkImport(node)
    if (ts.isImportEqualsDeclaration(node)) return report(node, 'uses import =')
    if (ts.canHaveModifiers(node) && ts.getModifiers(node)?.some(m => m.kind === ts.SyntaxKind.DeclareKeyword)) report(node, 'declares a global')
    if (ts.isBinaryExpression(node) && node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && node.operatorToken.kind <= ts.SyntaxKind.LastAssignment && /^process\b/.test(node.left.getText())) report(node, 'changes process')
    if (ts.isPropertyAccessExpression(node) && /^process\.(env|argv)$/.test(node.getText()) && ts.isCallExpression(node.parent) && node.parent.expression !== node) report(node, `passes ${node.getText()} around`)
    // A write to models/${name} is only in models/ if no name climbs out of it.
    if ((ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) && /(^|\/)\.\.(\/|$)/.test(node.text) && !/^(\.\.|(\.\.\/)(models(\/(?!.*\.\.)|$))?)$|^\/?\.\.\/models\/(?!.*\.\.)/.test(node.text)) report(node, 'names a path outside models/')
    if (ts.isWithStatement(node)) report(node, 'uses with')
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const arg = node.arguments[0]
      if (!(arg && ts.isStringLiteral(arg) && /^\.\/[a-z0-9-]+$/.test(arg.text))) report(node, 'imports something chosen when it runs')
    }
    if (ts.isMetaProperty(node) && node.keywordToken === ts.SyntaxKind.ImportKeyword) globalUse(node, 'import.meta')
    if ((ts.isIdentifier(node) || ts.isStringLiteralLike(node)) && REFLECTION.test(node.text)) report(node, `reaches for ${node.text}`)
    if (ts.isElementAccessExpression(node)) {
      let key: ts.Expression = node.argumentExpression
      while (ts.isParenthesizedExpression(key)) key = key.expression
      const glued = ts.isBinaryExpression(key) && key.operatorToken.kind === ts.SyntaxKind.PlusToken && /['"`]/.test(key.getText())
      if (glued && REFLECTION.test(textOf(key))) report(node, 'spells out a hidden property name')
    }
    if (ts.isIdentifier(node)) {
      const p = node.parent
      const isName = (ts.isPropertyAccessExpression(p) && p.name === node) || (ts.isPropertyAssignment(p) && p.name === node) ||
        (ts.isBindingElement(p) && p.propertyName === node) || ts.isMetaProperty(p) || ts.isLabeledStatement(p) || ts.isBreakOrContinueStatement(p)
      if (!isName) {
        const symbol = symbolOf(node)
        if (!symbol?.declarations?.length) { if (node.text !== 'arguments') globalUse(node, node.text) }
        else if (writers.has(symbol)) {
          const name = writers.get(symbol)!
          if (ts.isCallExpression(p) && p.expression === node) checkWrite(p, name)
          else report(node, `passes ${name} around`)
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return findings
}

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp']

/** A GLB must be one whole, self-contained model: nothing linked, nothing tucked in after it. */
export function checkGlb(glb: Uint8Array): Finding[] {
  const bad = (what: string) => [{ what }]
  const view = new DataView(glb.buffer, glb.byteOffset, glb.byteLength)
  if (glb.length < 20 || view.getUint32(0, true) !== 0x46546c67) return bad('is not a GLB')
  if (view.getUint32(8, true) !== glb.length) return bad('has data after the model, or is cut short')
  const chunks: { type: number; data: Uint8Array }[] = []
  for (let at = 12; at < glb.length;) {
    if (at + 8 > glb.length) return bad('has a broken chunk')
    const length = view.getUint32(at, true)
    if (at + 8 + length > glb.length) return bad('has a broken chunk')
    chunks.push({ type: view.getUint32(at + 4, true), data: glb.subarray(at + 8, at + 8 + length) })
    at += 8 + length
  }
  if (chunks[0]?.type !== 0x4e4f534a || chunks.length > 2 || (chunks[1] && chunks[1].type !== 0x004e4942)) return bad('has chunks that are not glTF')
  let json: any
  try { json = JSON.parse(new TextDecoder().decode(chunks[0].data)) } catch { return bad('has unreadable JSON') }
  const findings: Finding[] = []
  const walk = (value: unknown, key: string): void => {
    if (key === 'uri') findings.push({ what: `links to ${JSON.stringify(value).slice(0, 80)}` })
    if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, Array.isArray(value) ? '' : k)
  }
  walk(json, '')
  for (const image of json.images ?? []) if (!IMAGE_TYPES.includes(image.mimeType)) findings.push({ what: `has an image of type ${image.mimeType}` })
  const stored = (json.buffers ?? []).reduce((n: number, b: any) => n + b.byteLength, 0)
  if ((chunks[1]?.data.length ?? 0) > stored + 3) findings.push({ what: 'has data no buffer uses' })
  return findings
}

function checkJson(text: string): Finding[] {
  try { JSON.parse(text) } catch { return [{ what: 'is not valid JSON' }] }
  const link = /"\s*(javascript|data|vbscript|file):[^"]*"/i.exec(text)
  return link ? [{ what: `has a ${link[1]}: link` }] : []
}

export type PrFile = { path: string; mode: string; data: Uint8Array }

/** Every file as the PR leaves it, and what is wrong with each; files without a finding are left out. `mode` is Git's: 100644 is a plain file. */
export function checkFiles(files: PrFile[]): Map<string, Finding[]> {
  const found = new Map<string, Finding[]>()
  const add = (path: string, more: Finding[]) => { if (more.length) found.set(path, [...(found.get(path) ?? []), ...more]) }
  const generators = new Map<string, string>()
  for (const { path, mode, data } of files) {
    if (mode !== '100644') { add(path, [{ what: `is not a plain file (mode ${mode})` }]); continue }
    if (!isModelFile(path)) { add(path, [{ what: 'is not a model file' }]); continue }
    const kind = path.split('.').at(-1) as keyof typeof MAX_BYTES
    if (data.length > MAX_BYTES[kind]) { add(path, [{ what: `is ${(data.length / 1e6).toFixed(1)} MB` }]); continue }
    if (kind === 'glb') { add(path, checkGlb(data)); continue }
    const text = new TextDecoder('utf-8', { ignoreBOM: true }).decode(data)
    text.split('\n').forEach((l, i) => { if (INVISIBLE.test(l)) add(path, [{ line: i + 1, what: 'has invisible or direction-changing characters' }]) })
    if (kind === 'ts') generators.set(path, text)
    else add(path, checkJson(text))
  }
  for (const [path, more] of checkGenerators(generators)) add(path, more)
  return found
}
