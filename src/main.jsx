import { enableKnot } from './knot'
import { setupDemos } from './demos'
import './index.css'

// Production ships the static markup. Only the dev server needs React in the browser.
if (import.meta.env.DEV) {
  const { createRoot } = await import('react-dom/client')
  const { flushSync } = await import('react-dom')
  const { default: App } = await import('./App')
  const root = createRoot(document.getElementById('root'))
  flushSync(() => root.render(<App />))
}

const button = document.querySelector('.theme')
const system = matchMedia('(prefers-color-scheme: dark)')
let preference = document.documentElement.dataset.theme

function updateTheme() {
  const mode = preference || (system.matches ? 'dark' : 'light')
  document.documentElement.dataset.theme = mode
  button.setAttribute('aria-pressed', String(mode === 'dark'))
}

button.addEventListener('click', () => {
  preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', preference)
  } catch {
    // The toggle still works for this visit when storage is disabled.
  }
  updateTheme()
})
system.addEventListener('change', updateTheme)
updateTheme()
button.hidden = false

const fragment = location.hash.slice(1).toLowerCase().split('/')[0]
const aliases = { work: 'experience', certifications: 'education', coursework: 'education', achievements: 'projects' }
const target = document.getElementById(aliases[fragment] || fragment)
if (target && (import.meta.env.DEV || target.id !== location.hash.slice(1))) {
  history.replaceState(null, '', '#' + target.id)
  target.scrollIntoView()
}

enableKnot(document.querySelector('.knot'))
setupDemos()

const copy = document.querySelector('.copy')
if (navigator.clipboard) {
  copy.hidden = false
  let timeout
  copy.addEventListener('click', async () => {
    const status = copy.nextElementSibling
    try {
      await navigator.clipboard.writeText(copy.previousElementSibling.textContent)
      status.textContent = 'Copied'
    } catch {
      status.textContent = 'Copy failed'
    }
    clearTimeout(timeout)
    timeout = setTimeout(() => { status.textContent = '' }, 2400)
  })
}
