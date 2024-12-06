import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, test, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import HomePage from '../../pages/HomePage';
import { userEvent } from '@testing-library/user-event';
import ExplorePage from '../../pages/ExplorePage';
import { MockedProvider } from '@apollo/client/testing';
import jest from 'jest-mock';
import { useUserSettingsStore } from '../../store/UserSettingsStore';

vi.mock('../../store/UserSettingsStore', async () => {
  const mockedState = {
    isLoggedIn: true,
  }
  const mockedStore = () => mockedState;
  mockedStore.getState = () => mockedState;
  return {useUserSettingsStore: mockedStore};
})

describe('Testing HomePage.tsx rendering and button functionality', () => {
  beforeEach(() => {
    // IntersectionObserver isn't available in test environment
    const mockIntersectionObserver = jest.fn();
    mockIntersectionObserver.mockReturnValue({
      observe: () => null,
      unobserve: () => null,
      disconnect: () => null,
    });
    // @ts-expect-error  // IntersectionObserver isn't available in test environment
    window.IntersectionObserver = mockIntersectionObserver;
  });

  test('Test snapshot match', () => {
    const { asFragment } = render(
      <MockedProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  test('Test if clicking on "Explore your next inspiration today"-button leads to ExplorePage.tsx', async () => {
    render(
      <MockedProvider>
        <MemoryRouter>
          <HomePage />
          <Routes>
            <Route path="/ExplorePage" element={<ExplorePage />} />
          </Routes>
        </MemoryRouter>
      </MockedProvider>,
    );

    const exploreLink = screen.getByText('Explore Your Next Inspiration Today');
    expect(exploreLink).toBeDefined();
    expect(exploreLink).toBeInTheDocument();

    await userEvent.click(exploreLink);
    expect(screen.getByText('Explore diaries written by different users:')).toBeInTheDocument();
  });
});
