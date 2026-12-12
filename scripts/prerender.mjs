import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { projects } from '../src/data/projects.js'
import { html } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root) || !html.includes('<h1>')) throw new Error('Missing portfolio markup')
writeFileSync('dist/index.html', template.replace(root, () => `<div id="root">${html}</div>`))

// Preserve bookmarks from the multi-page site without indexing duplicate pages.
const sections = {
  experience: ['work', 'experience'],
  education: ['education', 'coursework', 'certifications'],
  contact: ['contact'],
  projects: ['projects', ...projects.map(({ id }) => `projects/${id}`)],
}
for (const [section, paths] of Object.entries(sections)) {
  const redirect = `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/#${section}">
<title>Sriram Naidu Thota</title><a href="/#${section}">View ${section}</a></html>`
  for (const path of paths) {
    mkdirSync(`dist/${path}`, { recursive: true })
    writeFileSync(`dist/${path}/index.html`, redirect)
  }
}
rmSync('dist-ssr', { recursive: true, force: true })
