import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import ExplorePage from './pages/ExplorePage';
import TravelDiaryInfo from './components/TravelDiaryInfo';

function App() {
  return (
      <Routes>
        <Route path="/" element={<ExplorePage />} />
        <Route path="/DiaryPage" element={<TravelDiaryInfo diary={useLocation().state?.diary} />} />
      </Routes>
  );
}

export default App;
