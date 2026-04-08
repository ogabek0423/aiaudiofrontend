import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import LandingPage from '../pages/LandingPage';
import WorkspacePage from '../pages/WorkspacePage';

const AppRouter = () => {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
        </Routes>
      </main>
    </Router>
  );
};

export default AppRouter;