import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useCurrentUser } from './context/AppState.jsx'
import AppShell from './components/layout/AppShell.jsx'
import Landing from './features/home/Landing.jsx'
import Dashboard from './features/home/Dashboard.jsx'
import LearnHome from './features/learn/LearnHome.jsx'
import LessonDetail from './features/learn/LessonDetail.jsx'
import ChannelGuide from './features/learn/ChannelGuide.jsx'
import Certificate from './features/learn/Certificate.jsx'
import Glossary from './features/learn/Glossary.jsx'
import TrackHome from './features/track/TrackHome.jsx'
import ProjectDetail from './features/track/ProjectDetail.jsx'
import ReportConcern from './features/track/ReportConcern.jsx'
import ConcernDetail from './features/track/ConcernDetail.jsx'
import ProposeHome from './features/propose/ProposeHome.jsx'
import ProposalBuilder from './features/propose/ProposalBuilder.jsx'
import ProposalDetail from './features/propose/ProposalDetail.jsx'
import ExchangeHome from './features/exchange/ExchangeHome.jsx'
import AdminHome from './features/admin/AdminHome.jsx'
import ImpactReport from './features/impact/ImpactReport.jsx'
import AdoptBrief from './features/adopt/AdoptBrief.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function RequireAuth({ children }) {
  const user = useCurrentUser()
  // No separate /login page — unauthenticated users land on the public page,
  // where the Sign in / Register modal lives.
  if (!user) return <Navigate to="/" replace />
  return children
}

function AdminRoute({ children }) {
  const user = useCurrentUser()
  if (user?.role !== 'admin') return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  const user = useCurrentUser()

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* public landing — signed-in users always go straight to the dashboard */}
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
        {/* /login kept only as a redirect for old links; the modal lives on "/" */}
        <Route path="/login" element={<Navigate to={user ? '/dashboard' : '/'} replace />} />
        {/* the impact report is public by design — transparency needs no account */}
        <Route path="/impact" element={<ImpactReport />} />

        {/* signed-in app */}
        <Route
          element={
            <RequireAuth>
              <AppShell />
            </RequireAuth>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/learn" element={<LearnHome />} />
          <Route path="/learn/channels" element={<ChannelGuide />} />
          <Route path="/certificate/:countryId" element={<Certificate />} />
          <Route path="/learn/:lessonId" element={<LessonDetail />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/track" element={<TrackHome />} />
          <Route path="/track/report" element={<ReportConcern />} />
          <Route path="/track/concern/:concernId" element={<ConcernDetail />} />
          <Route path="/propose/project/:projectId" element={<ProjectDetail />} />
          <Route path="/propose" element={<ProposeHome />} />
          <Route path="/propose/new" element={<ProposalBuilder />} />
          <Route path="/propose/:proposalId" element={<ProposalDetail />} />
          <Route path="/exchange" element={<ExchangeHome />} />
          <Route path="/adopt" element={<AdoptBrief />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminHome />
              </AdminRoute>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to={user ? '/dashboard' : '/'} replace />} />
      </Routes>
    </>
  )
}
