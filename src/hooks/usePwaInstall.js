import { useCallback, useEffect, useState } from 'react'

function checkStandalone() {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
  )
}

function checkIos() {
  if (typeof navigator === 'undefined') return false
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isStandalone, setIsStandalone] = useState(checkStandalone)
  const [isIos] = useState(checkIos)
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('tahim-pwa-dismissed') === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const onBeforeInstallPrompt = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }

    const onAppInstalled = () => {
      setDeferredPrompt(null)
      setIsStandalone(true)
    }

    const media = window.matchMedia('(display-mode: standalone)')
    const onDisplayModeChange = (e) => {
      setIsStandalone(e.matches || window.navigator.standalone === true)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onAppInstalled)
    media.addEventListener?.('change', onDisplayModeChange)

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onAppInstalled)
      media.removeEventListener?.('change', onDisplayModeChange)
    }
  }, [])

  const promptInstall = useCallback(async () => {
    if (!deferredPrompt) return false
    deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    setDeferredPrompt(null)
    if (choice?.outcome === 'accepted') {
      setIsStandalone(true)
      return true
    }
    return false
  }, [deferredPrompt])

  const dismissPrompt = useCallback(() => {
    setDismissed(true)
    try {
      sessionStorage.setItem('tahim-pwa-dismissed', '1')
    } catch {
      // ignore storage failure
    }
  }, [])

  return {
    isStandalone,
    isIos,
    canPromptInstall: Boolean(deferredPrompt) && !isStandalone,
    showBanner: !isStandalone && !dismissed && (Boolean(deferredPrompt) || isIos),
    promptInstall,
    dismissPrompt,
  }
}
