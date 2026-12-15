import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DemoProvider } from './context/DemoContext'
import { PageShell } from './components/layout/PageShell'
import { HomePage } from './pages/HomePage'
import { MarketplacePage } from './pages/MarketplacePage'
import { SkillDetailsPage } from './pages/SkillDetailsPage'
import { WalletPage } from './pages/WalletPage'
import { MySessionsPage } from './pages/MySessionsPage'
import { MentorDeskPage } from './pages/MentorDeskPage'
import { ProfilePage } from './pages/ProfilePage'
import { HowItWorksPage } from './pages/HowItWorksPage'

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <PageShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/skills/:id" element={<SkillDetailsPage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/sessions" element={<MySessionsPage />} />
            <Route path="/mentor" element={<MentorDeskPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageShell>
      </BrowserRouter>
    </DemoProvider>
  )
}
