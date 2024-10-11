import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import ExplorePage from './pages/ExplorePage';
import TravelDiaryInfo from './components/TravelDiaryInfo';
import ChangeSettings from './pages/ChangeSettings';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CreatePage from './pages/CreatePage'
import HomePage from './pages/HomePage.tsx';

function App() {
  return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/ExplorePage" element={<ExplorePage />} />
        <Route path="/DiaryPage" element={<TravelDiaryInfo diary={useLocation().state?.diary} />} />
        <Route path="/Profile" element={<ChangeSettings />} />
        <Route path="/Logout" element={<LoginPage />} />
        <Route path="/RegisterPage" element={<RegisterPage />} />
        <Route path="/CreatePage" element={<CreatePage />} />
      </Routes>
  );
}

export default App;
