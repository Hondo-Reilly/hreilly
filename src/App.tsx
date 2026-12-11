import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './Home';
import Resume from './Resume';
import ProjectPage from './ProjectPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/projects/:slug" element={<ProjectPage />} />
      <Route path="/resume-new" element={<Navigate to="/resume" replace />} />
    </Routes>
  )
}
