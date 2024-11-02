import { useState } from 'react';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
//@ts-ignore
import SearchIcon from '@mui/icons-material/Search';

export default function Searchbar({ onSearch }: {onSearch: (term: string) => void}) {
  const [inputValue, setInputValue] = useState('');

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    
    // Takes in the search term that will be passed from ExplorePage.tsx,
    // to be used in a graphQL query for fetching diaries containing the search term.
    onSearch(inputValue);
    setInputValue(inputValue);
  };

  return (
    <Paper
      component="form"
      sx={{ p: '2px 4px',
        display: 'flex',
        alignItems: 'center',
        width: "90%",
        margin: "2vh",
        bgcolor: 'secondary.light',
      }}
      onSubmit={handleSearch}
    >
      <InputBase
        sx={{ ml: 1, flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        placeholder="Search for diaries"
        inputProps={{ 'aria-label': 'search for diaries' }}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}

      />
      <IconButton type="submit" sx={{ p: '10px' }} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}
