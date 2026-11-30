import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { img } from './data.js'
import { useApp } from './app.js'
import { Icon } from './ui.jsx'

export function Splash() {
  const { reset } = useApp()
  useEffect(() => {
    const timer = setTimeout(() => reset({ id: 'welcome' }), 1700)
    return () => clearTimeout(timer)
  }, [reset])
  return (
    <button type="button" className="hw-splash" onClick={() => reset({ id: 'welcome' })} aria-label="hawaliik, open the app">
      <motion.img src={img('logo')} alt="" width="170" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} />
      <small>© 2026 hawaliik® · All rights reserved</small>
    </button>
  )
}

const Google = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285f4" d="M22 12.200c0-.7-.1-1.400-.2-2H12v3.900h5.600a4.800 4.800 0 01-2.100 3.100v2.600h3.400c2-1.800 3.100-4.500 3.100-7.600z" />
    <path fill="#34a853" d="M12 22.400c2.800 0 5.200-.9 6.900-2.600l-3.400-2.600c-.9.600-2.100 1-3.500 1-2.700 0-5-1.800-5.800-4.300H2.700v2.700A10.400 10.400 0 0012 22.400z" />
    <path fill="#fbbc05" d="M6.200 13.900a6.200 6.200 0 010-4V7.200H2.700a10.400 10.400 0 000 9.400z" />
    <path fill="#ea4335" d="M12 5.700c1.500 0 2.900.5 4 1.500l3-3A10.400 10.400 0 002.700 7.200l3.500 2.7c.8-2.5 3.1-4.200 5.800-4.200z" />
  </svg>
)
const Apple = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.500 12.700c0-2.4 2-3.5 2-3.6a4.300 4.300 0 00-3.4-1.800c-1.400-.2-2.800.8-3.5.8s-1.800-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.600 2.800-.4 7 1.2 9.300.8 1.100 1.700 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.100 2.8-2.3c.9-1.3 1.2-2.5 1.3-2.600-.1 0-2.500-1-2.5-3.600zM14.200 5.600c.6-.8 1.1-1.900 1-3-.9 0-2.100.6-2.8 1.4-.6.7-1.1 1.8-1 2.900 1.1.1 2.1-.5 2.8-1.3z" /></svg>
)

const Social = ({ apple, onClick }) => (
  <motion.button type="button" className="hw-social" whileTap={{ scale: 0.97 }} onClick={onClick}>
    {apple ? <Apple /> : <Google />}<span>Continue with {apple ? 'Apple' : 'Google'}</span>
  </motion.button>
)

const float = (delay, by) => ({ animate: { y: [0, -by, 0] }, transition: { duration: 5, delay, repeat: Infinity, ease: 'easeInOut' } })

export function Welcome() {
  const { go, reset } = useApp()
  return (
    <div className="hw-welcome">
      <p className="hw-welcome__title"><motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>Everything you need,</motion.span><motion.b initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>All Around You</motion.b></p>
      <div className="hw-orbit" aria-hidden="true">
        <motion.i className="hw-orbit__ring" initial={{ scale: 0.6, rotate: -90, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 1.1, ease: [0.2, 0.7, 0.1, 1] }} />
        <motion.i className="hw-orbit__core" {...float(0, 12)} />
        <motion.i className="hw-orbit__small" {...float(0.8, -16)} />
        <motion.i className="hw-orbit__pink" {...float(1.6, 18)} drag dragSnapToOrigin />
      </div>
      <motion.button type="button" className="hw-main" whileTap={{ scale: 0.97 }} onClick={() => go({ id: 'signin' })}>Get Started</motion.button>
      <p className="hw-or">or</p>
      <Social onClick={() => reset({ id: 'home' })} />
      <p className="hw-small">Already have an account? <button type="button" onClick={() => go({ id: 'signin' })}>Sign In</button></p>
    </div>
  )
}

// The demo never asks for real details: a tap on a field fills in the design's sample.
const EMAIL = 'your.email@hawaliik.com'

export function SignIn() {
  const { back, reset, say } = useApp()
  const [email, setEmail] = useState('')
  const [secret, setSecret] = useState(false)
  const [stay, setStay] = useState(false)
  const [busy, setBusy] = useState(false)
  const ready = email === EMAIL && secret
  useEffect(() => {
    if (!email || email === EMAIL) return undefined
    const timer = setTimeout(() => setEmail(EMAIL.slice(0, email.length + 1)), 28)
    return () => clearTimeout(timer)
  }, [email])
  useEffect(() => {
    if (!busy) return undefined
    const timer = setTimeout(() => reset({ id: 'home' }), 900)
    return () => clearTimeout(timer)
  }, [busy, reset])
  return (
    <div className="hw-signin">
      <button type="button" className="hw-tool hw-signin__back" aria-label="Back" onClick={back}><Icon name="back" /></button>
      <p className="hw-signin__title">Welcome back!</p>
      <button type="button" className="hw-field" data-filled={Boolean(email)} onClick={() => setEmail((old) => old || EMAIL.slice(0, 1))}>{email || 'Enter Your Email Address'}</button>
      <button type="button" className="hw-field" data-filled={secret} aria-label={secret ? 'Password filled' : 'Enter Your Password'} onClick={() => { setSecret(true); setEmail((old) => old || EMAIL.slice(0, 1)) }}>
        {secret ? <span aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <motion.i key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.03 }} />)}</span> : 'Enter Your Password'}
      </button>
      <motion.button type="button" className="hw-main" disabled={!ready || busy} animate={ready ? { scale: [1, 1.04, 1] } : { scale: 1 }} onClick={() => setBusy(true)}>
        {busy ? <i className="hw-spin" aria-label="Signing in" role="img" /> : 'Sign In'}
      </motion.button>
      <p className="hw-small">{ready ? 'Forgot your password?' : 'Tap the fields to fill them in.'} {ready && <button type="button" onClick={() => say('A reset link is on its way')}>Reset password</button>}</p>
      <button type="button" className="hw-check" role="checkbox" aria-checked={stay} onClick={() => setStay(!stay)}><i>{stay && <Icon name="check" size={13} />}</i>Stay signed in</button>
      <p className="hw-or hw-or--end">or</p>
      <Social onClick={() => reset({ id: 'home' })} />
      <Social apple onClick={() => reset({ id: 'home' })} />
      <p className="hw-small">Don’t have an account? <button type="button" onClick={() => say('Sign up opens here')}>Sign Up</button></p>
    </div>
  )
}
