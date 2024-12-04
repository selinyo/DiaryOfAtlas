import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import ExplorePage from './pages/ExplorePage.tsx';
import TravelDiaryInfo from './components/TravelDiaryInfo.tsx';
import CreatePage from './pages/CreatePage.tsx';
import HomePage from './pages/HomePage.tsx';
import FavoritePage from './pages/FavoritePage.tsx';
import LoginPage from './pages/LoginPage.tsx';

function App() {
  return (
    <Routes aria-hidden={true}>
      <Route path="/" element={<HomePage />} />
      <Route path="/LoginPage" element={<LoginPage />} />
      <Route path="/HomePage" element={<HomePage />} />
      <Route path="/ExplorePage" element={<ExplorePage />} />
      <Route path="/DiaryPage" element={<TravelDiaryInfo diary={useLocation().state?.diary} />} />
      <Route path="/CreatePage" element={<CreatePage />} />
      <Route path="/FavoritePage" element={<FavoritePage />} />
    </Routes>
  );
}

export default App;
