import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { TopNav, BottomNav } from './components/Navigation'
import { Spinner } from './components/ui'

const Home = lazy(() => import('./pages/Home'))
const Onboarding = lazy(() => import('./pages/Onboarding'))
const Explore = lazy(() => import('./pages/Explore'))
const ProgramDetail = lazy(() => import('./pages/ProgramDetail'))
const Saved = lazy(() => import('./pages/Saved'))
const Profile = lazy(() => import('./pages/Profile'))
const Connections = lazy(() => import('./pages/Connections'))
const Assistant = lazy(() => import('./pages/Assistant'))
const About = lazy(() => import('./pages/About'))
const Demo = lazy(() => import('./pages/Demo'))
const Organizations = lazy(() => import('./pages/Organizations'))
const Opportunities = lazy(() => import('./pages/Opportunities'))

function LoadingFallback() {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-400)' }}>
      <Spinner size={28} />
    </div>
  )
}

function AppShell() {
  const location = useLocation()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <TopNav />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/program/:id" element={<ProgramDetail />} />
            <Route path="/saved" element={<Saved />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/connections" element={<Connections />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/about" element={<About />} />
            <Route path="/demo" element={<Demo />} />
            <Route path="/organizations" element={<Organizations />} />
            <Route path="/opportunities" element={<Opportunities />} />
            {/* Redirect /home to / */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
