import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import ExplorePage from './pages/ExplorePage.tsx';
import TravelDiaryInfo from './components/TravelDiaryInfo.tsx';
import CreatePage from './pages/CreatePage.tsx';
import HomePage from './pages/HomePage.tsx';
import FavoritePage from './pages/FavoritePage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import { useUserSettingsStore } from './store/UserSettingsStore.ts';

function App() {
  const { isLoggedIn } = useUserSettingsStore();
  const location = useLocation();
  if (isLoggedIn) {
    return (
      <Routes aria-hidden={true}>
        <Route path="/" element={<HomePage />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/ExplorePage" element={<ExplorePage />} />
        <Route path="/DiaryPage" element={<TravelDiaryInfo diary={location.state?.diary} />} />
        <Route path="/CreatePage" element={<CreatePage />} />
        <Route path="/FavoritePage" element={<FavoritePage />} />
      </Routes>
    );
  } else {
    return (
      <Routes aria-hidden={true}>
        <Route path="/" element={<HomePage />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/HomePage" element={<LoginPage />} />
        <Route path="/ExplorePage" element={<LoginPage />} />
        <Route path="/DiaryPage" element={<TravelDiaryInfo diary={location.state?.diary} />} />
        <Route path="/CreatePage" element={<LoginPage />} />
        <Route path="/FavoritePage" element={<LoginPage />} />
      </Routes>
    );
  }
}

export default App;
