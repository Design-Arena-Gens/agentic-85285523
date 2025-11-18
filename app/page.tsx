'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const Scene = dynamic(() => import('./components/Scene'), {
  ssr: false,
  loading: () => <div className="loading">Loading Solar System...</div>
})

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div className="loading">Initializing...</div>}>
        <Scene />
      </Suspense>
    </main>
  )
}
