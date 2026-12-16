const VIEWER = 'https://landmarks.barrelman.dev/viewer.html'
// A fork's commits are served under this repository too once it has a pull request.
const RAW = 'https://raw.githubusercontent.com/alexwohlbruck/landmarks'

/** The website viewer's address for a landmark's model file, placed as the catalog has it at a commit. */
export const viewerLink = (file: string, commit: string, landmark: string) =>
  `${VIEWER}?${new URLSearchParams({ model: `${RAW}/${commit}/${file}`, landmark })}`

/** The website viewer's address for a pull request's models, at its newest push; with `landmark`, opened at that one. */
export const pullLink = (pr: number, landmark?: string) =>
  `${VIEWER}?${new URLSearchParams({ pr: String(pr), ...(landmark ? { landmark } : {}) })}`
