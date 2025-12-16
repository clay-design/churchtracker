import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import Sidebar from './components/Sidebar'
import ContributionDashboard from './components/ContributionDashboard'
import ContributionForm from './pages/ContributionForm'
import MembersPage from './pages/MembersPage'
import ReportsPage from './pages/ReportsPage'

export const App: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <Router>
      <ThemeProvider>
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#071024] to-[#041018]">
          <div className="flex">
            {/* Sidebar */}
            <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

            {/* Main Content */}
            <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-72'}`}>
              <div className="min-h-screen">
                <Routes>
                  <Route path="/" element={<ContributionDashboard />} />
                  <Route path="/contributions" element={<ContributionForm />} />
                  <Route path="/members" element={<MembersPage />} />
                  <Route path="/reports" element={<ReportsPage />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      </ThemeProvider>
    </Router>
  )
}

export default App
