const BREVO_FORM =
  'https://4ffdd970.sibforms.com/serve/MUIFAMIOAPBbgyWXfX0RWDe-zxAdY1D6ZXC4gltLHJ1uUovcodEXJASbrNTfpHr-0hKPPxLHkLvqc9GQWUMUDR7vNoc0LUcFgVMo77ENoo81vE80ejjaOxo4KKMrA3PWgox5iRLYKgQMP5045FEwWougdv4lHhOB7EIry-fnrwYAgecm27P7-Z6e8rtz9EeAadZxHZjaZd7dw0KYuw=='

export async function subscribeWordOfTheDay(email) {
  const body = new URLSearchParams({ EMAIL: email, email_address_check: '', locale: 'en' })
  await fetch(BREVO_FORM, { method: 'POST', mode: 'no-cors', body })
}
