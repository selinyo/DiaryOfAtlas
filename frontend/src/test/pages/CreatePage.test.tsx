import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import CreatePage from '../../pages/CreatePage';


describe('Navbar', () => {
  it('matches snapshot', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <Routes>
          <Route path="/CreatePage" element={<CreatePage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
