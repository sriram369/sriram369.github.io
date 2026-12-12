import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { repoRoot } from './baseline-utils.mjs'

const site = 'https://sriram369.github.io/'
const dist = join(repoRoot, 'dist')
const report = join(repoRoot, 'private/export/live-site-check.md')
const html = readFileSync(join(dist, 'index.html'), 'utf8')
const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g)].map(match => match[1])

const results = []
for (const path of ['/', ...assets, '/Sriram_Resume.pdf']) {
  const local = readFileSync(join(dist, path === '/' ? 'index.html' : path))
  const response = await fetch(new URL(path, site), { signal: AbortSignal.timeout(15000) })
  const matches = response.ok && local.equals(Buffer.from(await response.arrayBuffer()))
  results.push(`- [${matches ? 'x' : ' '}] ${path} (HTTP ${response.status})`)
  if (!matches) process.exitCode = 1
}

const summary = results.join('\n')
mkdirSync(dirname(report), { recursive: true })
writeFileSync(report, `# Live site check\n\n${site} checked at ${new Date().toISOString()}\n\n${summary}\n`)
console.log(summary)
if (process.exitCode) console.error('The deployed site differs from the local build.')
