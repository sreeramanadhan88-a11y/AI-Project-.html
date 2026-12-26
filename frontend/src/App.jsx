
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import JobMatcher from "./pages/JobMatcher";
import SkillGapAnalyzer from "./pages/SkillGapAnalyzer";
import MockInterview from "./pages/MockInterview";
import CareerRoadmap from "./pages/CareerRoadmap";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="resume-analyzer" element={<ResumeAnalyzer />} />
          <Route path="job-matcher" element={<JobMatcher />} />
          <Route path="skill-gap" element={<SkillGapAnalyzer />} />
          <Route path="mock-interview" element={<MockInterview />} />
          <Route path="career-roadmap" element={<CareerRoadmap />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
