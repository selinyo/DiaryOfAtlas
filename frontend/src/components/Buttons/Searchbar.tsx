import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
// @ts-expect-error The Icon is found but it says it isn't
import SearchIcon from '@mui/icons-material/Search';
import { useFilterStore } from '../../store/DiariesChangeStore';

/**
 * Searchbar Component
 *
 * A functional component that returns a search bar, where users can type in words.
 * The resulting diaries will contain the search term in its displayed text.
 * @returns {JSX.Element} A MaterialUI search bar that will take in a user input, and display the diaries that contain the input.
 */

export default function Searchbar() {
  // Gets the state from the global state management for filtering.
  const { searchTerm, setSearchTerm, setOffset } = useFilterStore();

  /**
   * Handles input change in the searchbar, and stores the input in SessionStorage for persistence.
   * Pagination offset is reset to refresh the display of data after searching on some term.
   *
   * @param {React.ChangeEvent} e - The element whose event listener triggered the event
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    sessionStorage.setItem('search', term);
    setOffset(0);
    localStorage.setItem('offset', JSON.stringify(0));
  };

  return (
    <Paper
      aria-label={'Searchbar, search after some keyword.'}
      component="div"
      sx={{
        '@media (min-width: 600px)': {
          p: '2px 4px',
          display: 'flex',
          alignItems: 'center',
          width: '40vw',
          margin: '2vh',
          bgcolor: 'secondary.light',
        },
        p: '2px 4px',
        display: 'flex',
        alignItems: 'center',
        width: '60vw',
        margin: '2vh',
        bgcolor: 'secondary.light',
      }}
    >
      <InputBase
        aria-label={'Searchbar Input'}
        sx={{ ml: 1, flex: 1, alignItems: 'center', justifyContent: 'center' }}
        placeholder="Search for diaries"
        inputProps={{ 'aria-label': 'search for diaries' }}
        value={searchTerm || ''}
        onChange={handleInputChange}
      />
      <IconButton type="button" sx={{ p: '10px' }} aria-label="Searchbutton">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}
