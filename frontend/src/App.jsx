
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Register from './pages/Register'

import Dashboard from './pages/Dashboard'
import ResumeAnalyzer from './pages/ResumeAnalyzer'
import JobMatcher from './pages/JobMatcher'
// import SkillGapAnalyzer from './pages/SkillGapAnalyzer'
import MockInterview from './pages/MockInterview'
import CareerRoadmap from './pages/CareerRoadmap'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="/job-matcher" element={<JobMatcher />} />
            {/* <Route path="/skill-gap" element={<SkillGapAnalyzer />} /> */}
            <Route path="/mock-interview" element={<MockInterview />} />
            <Route path="/career-roadmap" element={<CareerRoadmap />} />
          </Route>
        </Route>

        <Route path="*" element={<Login />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
