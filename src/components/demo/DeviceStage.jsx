import { useEffect, useRef, useState } from 'react'
import { DEMO, DEMO_KEYS, SERVICES } from '../../content/site'
import { ACCENTS } from '../../content/visuals'
import { reduced, usePointerShift } from '../../lib/motion'
import { useMediaQuery } from '../../lib/useMediaQuery'
import Segmented from '../Segmented'
import { SCREENS } from './screens'
import { initialState } from './state'

const find = (key) => SERVICES.items.find((s) => s.key === key)
const OPTIONS = DEMO_KEYS.map((key) => [key, find(key).short])

/** A phone and a computer window that share one example state per service. */
export default function DeviceStage({ service, onService }) {
  const stage = useRef(null)
  usePointerShift(stage)
  const narrow = useMediaQuery('(max-width: 43.74rem)')
  const [data, setData] = useState(initialState)
  const [paused, setPaused] = useState(false)
  // On narrow screens one device is in front. It follows the service until the visitor picks one.
  const [picked, setPicked] = useState(null) // { service, device }
  const front = picked?.service === service ? picked.device : service === 'mobile' ? 'phone' : 'window'
  const show = (device) => setPicked({ service, device })

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'paused' : ''
  }, [paused])

  const { Phone, Window } = SCREENS[service]
  const state = data[service]
  const update = (patch) => setData((old) => ({ ...old, [service]: { ...old[service], ...patch } }))
  const reset = () => setData((old) => ({ ...old, [service]: initialState()[service] }))

  const device = (name, children) => {
    const behind = narrow && front !== name
    return (
      <div className={`device ${name} glass glass--raised`} data-front={front === name}>
        <div className="screen" role="group" aria-label={DEMO[name]} inert={behind}>
          {children}
        </div>
        {behind && (
          // Pointer shortcut only: keyboard and screen readers use the tabs below the stage.
          <button type="button" className="stage__catch" tabIndex={-1} aria-hidden="true" onClick={() => show(name)} />
        )}
      </div>
    )
  }

  return (
    <div
      id="demo"
      className="demo"
      tabIndex={-1}
      role="region"
      aria-label={DEMO.title}
      style={{ '--accent': ACCENTS[service] }}
    >
      <Segmented
        label={DEMO.pick}
        options={OPTIONS}
        value={service}
        onChange={onService}
        controls="demo-stage"
        accent={ACCENTS[service]}
        className="demo__picker"
      />
      <div ref={stage} id="demo-stage" className="stage" role="tabpanel" aria-label={find(service).name}>
        {device(
          'window',
          <>
            <div className="screen__bar">
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              {service === 'web' && (
                <span className="address" dir="ltr">
                  {DEMO.web.address}
                </span>
              )}
              <span className="sample">{DEMO.sample}</span>
            </div>
            <div key={service} className="screen__body">
              <Window state={state} update={update} />
            </div>
          </>,
        )}
        {device(
          'phone',
          <>
            <span className="phone__notch" aria-hidden="true" />
            <div className="screen__bar">
              <strong>{find(service).short}</strong>
              <span className="sample">{DEMO.sample}</span>
            </div>
            <div key={service} className="screen__body">
              <Phone state={state} update={update} />
            </div>
          </>,
        )}
      </div>
      {narrow && (
        <Segmented
          label={DEMO.views}
          options={[
            ['phone', DEMO.phone],
            ['window', DEMO.window],
          ]}
          value={front}
          onChange={show}
          controls="demo-stage"
          className="demo__views"
        />
      )}
      <p className="demo__note">{DEMO.note}</p>
      <div className="demo__controls">
        <button type="button" className="button button--glass button--small" onClick={reset}>
          {DEMO.reset}
        </button>
        {!reduced() && (
          <button type="button" className="button button--glass button--small" onClick={() => setPaused(!paused)}>
            {paused ? DEMO.play : DEMO.pause}
          </button>
        )}
      </div>
    </div>
  )
}
