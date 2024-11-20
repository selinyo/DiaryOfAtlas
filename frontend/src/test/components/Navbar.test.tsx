import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { describe, it, expect } from 'vitest';
import HomePage from '../../pages/HomePage';
import { userEvent } from '@testing-library/user-event';
import ExplorePage from '../../pages/ExplorePage';
import CreatePage from '../../pages/CreatePage';
import FavoritePage from '../../pages/FavoritePage';

describe('Navbar', () => {
  it('matches snapshot', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it('Check to see if Navbar will navigate correctly', async () => {
    render(
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ExplorePage" element={<ExplorePage />} />
          <Route path="/CreatePage" element={<CreatePage />} />
          <Route path="/FavoritePage" element={<FavoritePage />} />
        </Routes>
      </>,
    );
    const exploreLink = screen.findByText('Explore');
    expect( await exploreLink).toBeInTheDocument();

    userEvent.click(await exploreLink);
    expect(screen.getByText('Explore diaries')).toBeInTheDocument();
  });
});
