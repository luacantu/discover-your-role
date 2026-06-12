'use client'

import { useEffect, useState } from 'react'
import { ScanMatch } from '@/lib/data'

import BootScreen from './components/BootScreen'
import Nav from './components/Nav'
import HeroScan from './components/HeroScan'
import ScanResults from './components/ScanResults'
import Ticker from './components/Ticker'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import SuccessOverlay from './components/SuccessOverlay'

export default function Page() {
  const [bootDone, setBootDone] = useState(false)
  const [scanResults, setScanResults] = useState<ScanMatch[]>([])
  const [scanInterests, setScanInterests] = useState<string[]>([])
  const [scanVisible, setScanVisible] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  function handleBootComplete() {
    document.body.style.overflow = ''
    setBootDone(true)
  }

  function handleScanComplete(results: ScanMatch[], interests: string[]) {
    setScanResults(results)
    setScanInterests(interests)
    setScanVisible(true)
    setTimeout(() => {
      document.getElementById('scan-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 200)
  }

  function handleJoinSuccess() {
    setTimeout(() => setShowSuccess(true), 400)
  }

  return (
    <>
      {!bootDone && <BootScreen onComplete={handleBootComplete} />}

      <Nav />

      <HeroScan
        bootDone={bootDone}
        onScanComplete={handleScanComplete}
        onJoinSuccess={handleJoinSuccess}
      />

      <ScanResults
        results={scanResults}
        interests={scanInterests}
        visible={scanVisible}
        onJoinSuccess={handleJoinSuccess}
      />

      <Ticker />

      <ContactSection onJoinSuccess={handleJoinSuccess} />

      <Footer />

      <SuccessOverlay
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </>
  )
}
