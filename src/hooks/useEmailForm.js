import { useState } from 'react'
import { isValidEmail } from '../utils/validation'

export default function useEmailForm(onSubmit) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const changeEmail = (e) => {
    setEmail(e.target.value)
    setStatus('idle')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setStatus('invalid')
      return
    }
    setStatus('sending')
    try {
      await onSubmit(email)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return { email, status, changeEmail, handleSubmit }
}
