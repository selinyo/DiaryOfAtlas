import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, test, beforeAll, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import HomePage from '../../pages/HomePage';
import { userEvent } from '@testing-library/user-event';
import ExplorePage from '../../pages/ExplorePage';
import { MockedProvider } from '@apollo/client/testing';
import jest from 'jest-mock';
import { Home } from '@mui/icons-material';
import FilterButton from '../../components/Buttons/filterButton';

describe('Test filter button functionalities', () => {
    /*beforeEach(() => {
        // IntersectionObserver isn't available in test environment
            const mockIntersectionObserver = jest.fn();
            mockIntersectionObserver.mockReturnValue({
            observe: () => null,
            unobserve: () => null,
            disconnect: () => null
        });
        // @ts-ignore
        window.IntersectionObserver = mockIntersectionObserver;
      });
    
    beforeEach(() => {
        render(
            <MockedProvider>
                <MemoryRouter>
                    <ExplorePage />
                </MemoryRouter>
            </MockedProvider>
        );
    })*/

    test('Filtering button snapshot test', async () => {
        /*const filterBtn = screen.getByText('FILTERS');
        expect(filterBtn).toBeDefined();
        expect(filterBtn).toBeInTheDocument();

        await userEvent.click(filterBtn);
        expect(screen.getByText('Filter by a continent:')).toBeInTheDocument();

        const continentButton = screen.getByText('Continent');
        await userEvent.click(continentButton);

        const asiaOption = screen.getByText('Asia');
        await userEvent.click(asiaOption);

        expect(screen.queryByText('Filter by a continent:')).not.toBeInTheDocument();

        expect(screen.getByText('Continent: Asia')).toBeInTheDocument();*/
        const { asFragment } = render(
            <MockedProvider>
                <MemoryRouter>
                    <FilterButton />
                </MemoryRouter>
            </MockedProvider>
        );
        expect(asFragment()).toMatchSnapshot();
    })
})
