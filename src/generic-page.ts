/**
 * The website's page of generic models (`generic.html`): what each is, who made
 * it, and the pictures by others that it is drawn with. Written whole at build
 * time, so the credits can be read without scripts. Its GLBs lie beside it, not
 * among the release's models.
 */
import { createHash } from 'node:crypto'
import { creditPresentation } from '../web/credits'
import { creditsFor, genericModels, licenseFor, type Artwork, type Catalog, type CatalogModel } from './catalog'

const escape = (text: string) => text.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const link = (url: string, text: string) => `<a href="${escape(url)}">${escape(text)}</a>`

function creator(credit: ReturnType<typeof creditsFor>[number]): string {
  const { initials, profileUrl, detail } = creditPresentation(credit)
  const inner = `<span class="author-avatar" aria-hidden="true">${escape(initials)}</span><span class="author-text"><span class="author-name">${escape(credit.name)}</span>${detail ? `<small>${escape(detail)}</small>` : ''}</span>`
  return `<li class="author-credit">${profileUrl ? `<a class="credit-identity" href="${escape(profileUrl)}">${inner}</a>` : `<span class="credit-identity">${inner}</span>`}</li>`
}
const artwork = (art: Artwork) =>
  `<li>${link(art.url, art.title)} by ${escape(art.author)}, ${link(art.licenseUrl, art.license)}${art.changes ? `. ${escape(art.changes)}` : ''}</li>`

const section = (model: CatalogModel, file: string) => `
    <article id="${model.id}" class="generic-model">
      <h2>${escape(model.name!)}</h2>
      <model-viewer src="./${file}" alt="3D model: ${escape(model.name!)}" camera-controls touch-action="pan-y" shadow-intensity="1" exposure="1.1" interaction-prompt="none"></model-viewer>
      ${model.description ? `<p class="lede">${escape(model.description)}</p>` : ''}
      <div class="block"><h3>Model</h3>
        <ul class="credits-list">${creditsFor(model).map(creator).join('')}</ul>
        <p class="fine">The model: ${escape(licenseFor(model))}. <a href="./${file}" download="${model.id}.glb">Download GLB</a></p>
      </div>${model.artwork?.length ? `
      <div class="block"><h3>Artwork</h3>
        <p class="fine">Pictures by others that maps draw this model with. Each keeps its own license; that of the model does not cover them.</p>
        <ul class="artwork-list">
          ${model.artwork.map(artwork).join('\n          ')}
        </ul>
      </div>` : ''}
    </article>`

/** The page and its model files, by path in the site. `shell` holds `<!-- models -->` where they go. */
export function genericPage(catalog: Catalog, shell: string, readFile: (file: string) => Uint8Array): Map<string, Uint8Array> {
  const files = new Map<string, Uint8Array>()
  const sections = genericModels(catalog).map(model => {
    const bytes = readFile(model.file)
    const file = `generic/${model.id}-${createHash('sha256').update(bytes).digest('hex').slice(0, 12)}.glb`
    files.set(file, bytes)
    return section(model, file)
  })
  files.set('generic.html', new TextEncoder().encode(shell.replace('<!-- models -->', () => sections.join('\n'))))
  return files
}
