import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { describe, it, expect } from 'vitest';
import HomePage from '../../pages/HomePage';
import ExplorePage from '../../pages/ExplorePage';
import CreatePage from '../../pages/CreatePage';
import FavoritePage from '../../pages/FavoritePage';

describe('Navbar', () => {
  it('matches snapshot', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <Navbar />
          <Routes>
            <Route path="/HomePage" element={<HomePage />} />
            <Route path="/ExplorePage" element={<ExplorePage />} />
            <Route path="/CreatePage" element={<CreatePage />} />
            <Route path="/FavoritePage" element={<FavoritePage />} />
          </Routes>
      </MemoryRouter>,
    );
    expect(asFragment()).toMatchSnapshot();
  });  
});


