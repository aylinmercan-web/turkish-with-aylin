const OPEN_TRIAL = 'open-trial'

export function requestTrialForm() {
  window.history.replaceState(null, '', '#trial')
  window.dispatchEvent(new Event(OPEN_TRIAL))
}

export function onTrialRequest(handler) {
  const fromHash = () => {
    if (window.location.hash === '#trial') handler()
  }
  fromHash()
  window.addEventListener('hashchange', fromHash)
  window.addEventListener(OPEN_TRIAL, handler)
  return () => {
    window.removeEventListener('hashchange', fromHash)
    window.removeEventListener(OPEN_TRIAL, handler)
  }
}
