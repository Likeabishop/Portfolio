import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import MainLayout from './Layout/MainLayout';
import Hero from './pages/Hero';
import Stats from './pages/Stats';
import Projects from './pages/Projects';
import AboutMe from './pages/AboutMe';
import Skills from './pages/Skills';
import ContactMe from './pages/ContactMe';
import ProjectCaseStudy from './pages/ProjectCaseStudy';
import { journalRoutes } from './utils/routes';

// Portfolio pages share MainLayout; the journal (/journal/*) has its own shell.
const PortfolioShell = () => (
  <MainLayout>
    <Outlet />
  </MainLayout>
);

const App = () => {
  return (
    <Router>
      <Routes>
        {journalRoutes}
        <Route element={<PortfolioShell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="hero" element={<Hero />} />
          <Route path="stats" element={<Stats />} />
          <Route path="about" element={<AboutMe />} />
          <Route path="skills" element={<Skills />} />
          <Route path="contact" element={<ContactMe />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
          {/* Unmatched paths keep rendering the portfolio shell, as before. */}
          <Route path="*" element={null} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;