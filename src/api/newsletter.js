const WORD_OF_THE_DAY_FORM =
  'https://4ffdd970.sibforms.com/serve/MUIFAMIOAPBbgyWXfX0RWDe-zxAdY1D6ZXC4gltLHJ1uUovcodEXJASbrNTfpHr-0hKPPxLHkLvqc9GQWUMUDR7vNoc0LUcFgVMo77ENoo81vE80ejjaOxo4KKMrA3PWgox5iRLYKgQMP5045FEwWougdv4lHhOB7EIry-fnrwYAgecm27P7-Z6e8rtz9EeAadZxHZjaZd7dw0KYuw=='

const LEVEL_TEST_FORM =
  'https://4ffdd970.sibforms.com/serve/MUIFAGFYpq9n7AKtXvCbFTn7VQLNURspK01eJJMG33imCJOe1Vd1J0mIXdh5-3w86F48DUBvyMGW72vnlmTvU9YCr2h5hn9ugym068NkHTKEMNNyV9hbDeJtdRE8HEyDS2uj1HDScOPHhuS-MV8CzeutJw352A-HGTgXmt3Oj6OuWcAA_mOlZMHyuaumuguUa2-eP5erC7PTUakcVw=='

async function postToBrevo(form, fields) {
  const body = new URLSearchParams({ ...fields, email_address_check: '', locale: 'en' })
  await fetch(form, { method: 'POST', mode: 'no-cors', body })
}

export function subscribeWordOfTheDay(email) {
  return postToBrevo(WORD_OF_THE_DAY_FORM, { EMAIL: email })
}

export function sendLevelTestResult(email, level) {
  return postToBrevo(LEVEL_TEST_FORM, { EMAIL: email, LEVEL: level })
}
