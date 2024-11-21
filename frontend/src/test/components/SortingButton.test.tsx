import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, test} from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { userEvent } from '@testing-library/user-event';
import ExplorePage from '../../pages/ExplorePage';
import { MockedProvider } from '@apollo/client/testing';
import jest from 'jest-mock';
import FilterButton from '../../components/Buttons/filterButton';

describe('Test filter button functionalities', () => {
    beforeEach(() => {
        // IntersectionObserver isn't available in test environment
            const mockIntersectionObserver = jest.fn();
            mockIntersectionObserver.mockReturnValue({
            observe: () => null,
            unobserve: () => null,
            disconnect: () => null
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
            </MockedProvider>
        );
    })

    test('Test if sorting button and its options appear', async () => {
        const sortingBtn = screen.getByText('Sort by');
        expect(sortingBtn).toBeDefined();
        expect(sortingBtn).toBeInTheDocument();

        await userEvent.click(sortingBtn);
        const newest = screen.getByText('Newest diaries');
        expect(newest).toBeInTheDocument();

        const oldest = screen.getByText('Oldest diaries');
        expect(oldest).toBeInTheDocument();
        
    })
})

describe('Sorting button snapshot test', () => {
    test('matches snapshot', () => {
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
