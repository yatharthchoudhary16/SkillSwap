import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { SkillSwapAssistant } from '../assistant/SkillSwapAssistant'

export function PageShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <SkillSwapAssistant />
    </div>
  )
}
