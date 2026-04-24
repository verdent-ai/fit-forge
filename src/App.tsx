import { HashRouter, Routes, Route } from 'react-router-dom'
import LandingPage from '@/pages/LandingPage'
import AppLayout from '@/components/layout/AppLayout'
import DashboardPage from '@/pages/DashboardPage'
import SchedulePage from '@/pages/SchedulePage'
import MembersPage from '@/pages/MembersPage'
import CheckInPage from '@/pages/CheckInPage'
import SettingsPage from '@/pages/SettingsPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="members" element={<MembersPage />} />
          <Route path="checkin" element={<CheckInPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
