'use client'

import { useEffect, useState } from 'react'

/* ============================================================
   Cookie-Einwilligung + Google Analytics (DSGVO-konform)

   >>> SO AKTIVIERST DU GOOGLE ANALYTICS <<<
   1. In Google Analytics eine GA4-Property anlegen.
   2. Die Mess-ID kopieren (Format: G-XXXXXXXXXX).
   3. Hier unten bei GA_MEASUREMENT_ID einsetzen — fertig.

   Solange GA_MEASUREMENT_ID leer ist, wird NICHTS geladen und
   auch KEIN Banner gezeigt (keine Cookies = kein Banner nötig).
   Sobald eine ID drinsteht, erscheint das Banner und Analytics
   lädt ERST NACH dem Klick auf „Einverstanden".
   ============================================================ */
const GA_MEASUREMENT_ID = '' // <-- hier deine G-XXXXXXXXXX einsetzen

const TEXT = {
  de: {
    msg: 'Ich nutze Google Analytics, um zu verstehen, wie diese Seite genutzt wird. Das hilft mir, sie besser zu machen. Nur mit deiner Einwilligung.',
    accept: 'Einverstanden',
    decline: 'Nur Notwendige',
    more: 'Mehr im Datenschutz',
  },
  en: {
    msg: 'I use Google Analytics to understand how my site is used, so I can make it better. Only with your consent.',
    accept: 'I agree',
    decline: 'Essential only',
    more: 'More in privacy policy',
  },
}

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

function loadGA() {
  if (!GA_MEASUREMENT_ID || document.getElementById('ga-script')) return
  const s = document.createElement('script')
  s.id = 'ga-script'
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true })
}

export default function CookieConsent({ lang = 'de' }: { lang?: 'de' | 'en' }) {
  const [show, setShow] = useState(false)
  const t = TEXT[lang]

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return // nichts zu tun ohne ID
    const choice = localStorage.getItem('cookie-consent')
    if (choice === 'accepted') loadGA()
    else if (choice !== 'declined') setShow(true)
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] px-4 pb-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-ink/10 bg-paper p-5 shadow-lg sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-relaxed text-muted">
          {t.msg}{' '}
          <a href="/datenschutz" className="text-brand-text underline">
            {t.more}
          </a>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => {
              localStorage.setItem('cookie-consent', 'declined')
              setShow(false)
            }}
            className="rounded-full border border-black/15 px-4 py-2 text-sm font-medium transition hover:border-berry hover:text-berry"
          >
            {t.decline}
          </button>
          <button
            onClick={() => {
              localStorage.setItem('cookie-consent', 'accepted')
              loadGA()
              setShow(false)
            }}
            className="rounded-full bg-punch px-4 py-2 text-sm font-semibold text-ink transition hover:opacity-90"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  )
}
