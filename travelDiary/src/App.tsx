import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import ExplorePage from './pages/ExplorePage';
import TravelDiaryInfo from './components/TravelDiaryInfo';
import ChangeSettings from './pages/ChangeSettings';
import LoginPage from './pages/LoginPage';

function App() {
  return (
      <Routes>
        <Route path="/" element={<ExplorePage />} />
        <Route path="/DiaryPage" element={<TravelDiaryInfo diary={useLocation().state?.diary} />} />
        <Route path="/Profile" element={<ChangeSettings />} />
        <Route path="/Logout" element={<LoginPage />} />
      </Routes>
  );
}

export default App;
