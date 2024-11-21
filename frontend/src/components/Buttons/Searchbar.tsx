import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
//@ts-expect-error The Icon is found but it says it isn't
import SearchIcon from '@mui/icons-material/Search';
import { useFilterStore } from '../../store/DiariesChangeStore';

export default function Searchbar() {
  const { searchTerm, setSearchTerm } = useFilterStore();
  const { setOffset } = useFilterStore();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    sessionStorage.setItem('search', term);
    setOffset(0);
  };

  return (
    <Paper
      component="div"
      sx={{
        p: '2px 4px',
        display: 'flex',
        alignItems: 'center',
        width: '90%',
        margin: '2vh',
        bgcolor: 'secondary.light',
      }}
    >
      <InputBase
        sx={{ ml: 1, flex: 1, alignItems: 'center', justifyContent: 'center' }}
        placeholder="Search for diaries"
        inputProps={{ 'aria-label': 'search for diaries' }}
        value={searchTerm || ''}
        onChange={handleInputChange}
      />
      <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}
