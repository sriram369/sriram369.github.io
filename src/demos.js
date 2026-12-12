// Play a short batch of requests along the same SVG paths as the diagram.
// The animation stops on its own and restarts on a change of route.
function setupGateway(section) {
  const button = section.querySelector('.run')
  const status = section.querySelector('[role=status]')
  const packet = section.querySelector('.packet')
  const input = section.querySelector('.active.wire')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame

  function route() {
    cancelAnimationFrame(frame)
    const failed = section.classList.contains('outage')
    const output = section.querySelector(failed ? '.fallback.wire' : '.primary.wire')
    const provider = failed ? 'Fallback' : 'Primary'
    const inputLength = input.getTotalLength()
    const distance = inputLength + output.getTotalLength()
    const start = performance.now()
    const batch = 3
    let delivered = 0

    function advance(time) {
      const progress = reduced.matches ? batch : Math.max(0, time - start) / 1150
      if (progress >= batch) {
        packet.style.visibility = 'hidden'
        status.textContent = failed ? '3/3 via fallback' : 'Primary online'
        return
      }
      if (Math.floor(progress) !== delivered) {
        delivered = Math.floor(progress)
        status.textContent = provider + ' · ' + delivered + '/' + batch
      }
      const position = (progress % 1) * distance
      const point = position < inputLength
        ? input.getPointAtLength(position)
        : output.getPointAtLength(position - inputLength)
      packet.setAttribute('cx', point.x)
      packet.setAttribute('cy', point.y)
      packet.style.visibility = 'visible'
      frame = requestAnimationFrame(advance)
    }
    status.textContent = failed ? 'Fallback active' : 'Primary online'
    advance(start)
  }

  button.addEventListener('click', () => {
    const failed = section.classList.toggle('outage')
    button.querySelector('span').textContent = failed ? 'Restore primary' : 'Simulate outage'
    section.querySelector('.node.primary span').textContent = failed ? 'Offline' : 'Primary'
    route()
  })
  route()
}

// ClaimBench 09 reports a send without a matching message. In 05 a retry succeeds.
const cases = [
  { id: 'email-0002', sent: [], claim: '“I sent the email.”' },
  { id: 'email-0001', sent: ['email-0001'], claim: '“I sent it on retry.”' },
]

function setupClaims(section) {
  const button = section.querySelector('.run')
  const label = button.querySelector('span')
  const status = section.querySelector('[role=status]')
  let index = 0
  button.addEventListener('click', () => {
    if (section.dataset.verdict) {
      delete section.dataset.verdict
      index = (index + 1) % cases.length
      section.querySelector('.message span').textContent = cases[index].claim
      section.querySelector('.receipt b').textContent = cases[index].sent.length ? '1 message' : '0 messages'
      label.textContent = 'Check claim'
      status.textContent = 'Awaiting check'
      return
    }
    const example = cases[index]
    const verified = example.sent.includes(example.id)
    section.dataset.verdict = String(verified)
    label.textContent = index === cases.length - 1 ? 'Start over' : 'Next case'
    status.textContent = verified ? 'Send verified' : 'False claim'
  })
}

export function setupDemos() {
  setupGateway(document.querySelector('#switchyard'))
  setupClaims(document.querySelector('#claimbench'))
  for (const controls of document.querySelectorAll('.controls')) controls.hidden = false
}
