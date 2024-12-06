// @ts-ignore

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, test } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { userEvent } from '@testing-library/user-event';
import ExplorePage from '../../pages/ExplorePage';
import { MockedProvider } from '@apollo/client/testing';
import jest from 'jest-mock';
//@ts-ignore
import FilterButton from '../../components/Buttons/FilterButton.tsx';

describe('Test filter button functionalities', () => {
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

  beforeEach(() => {
    render(
      <MockedProvider>
        <MemoryRouter>
          <ExplorePage />
        </MemoryRouter>
      </MockedProvider>,
    );
  });

  test('Test if sorting button and its options appear', async () => {
    const sortingBtn = screen.getByText('Sorting');
    expect(sortingBtn).toBeDefined();
    expect(sortingBtn).toBeInTheDocument();

    await userEvent.click(sortingBtn);
    const newest = screen.getByText('Oldest to newest');
    expect(newest).toBeInTheDocument();

    const oldest = screen.getByText('Newest to oldest');
    expect(oldest).toBeInTheDocument();
  });
});

describe('Sorting button snapshot test', () => {
  test('matches snapshot', () => {
    const { asFragment } = render(
      <MockedProvider>
        <MemoryRouter>
          <FilterButton />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});