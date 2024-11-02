import { useEffect, useState } from 'react';
import {
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
  Typography,
} from '@mui/material';
import { FILTER_BY_CONTINENT, GET_COUNTRIES } from '../api/apolloQueries';
import { useLazyQuery, useQuery } from '@apollo/client';
const FilterDiaries = ({ onFilterChange }: {onFilterChange: (continents: string[]) => void}) => {
    const [selectedContinents, setSelectedContinents] = useState<string[]>([]);
    const { loading, error: queryError, data } = useQuery(GET_COUNTRIES);
    const [getDiaries] = useLazyQuery(FILTER_BY_CONTINENT);
  
    const [uniqueContinents, setUniqueContinents] = useState<string[]>([]);
  
    useEffect(() => {
      if (data) {
        const continents = data.getCountries.map((country: { Continent: string }) => country.Continent);
        const uniqueContinentsSet = new Set<string>(continents); 
        setUniqueContinents(Array.from(uniqueContinentsSet));
      }
    }, [data]);
  
    const handleChanged = (event: SelectChangeEvent<string[]>) => {
      const selected = event.target.value as string[];
      setSelectedContinents(selected);
      getDiaries({ variables: { continent: selected } });
      onFilterChange(selected);
    };
  
    if (loading) return <p>Loading countries...</p>;
    if (queryError) return <p>Error loading countries: {queryError.message}</p>;
  
  return (
    <Container>
      <Typography>Filters</Typography>
      <FormControl sx={{ mb: 2 }}>
        <InputLabel>Choose a continent</InputLabel>
        <Select
          multiple
          value={selectedContinents || ''}
          sx={{ mb: 2, minWidth: '200px', width: '20vw', bgcolor: 'primary.light' }}
          onChange={handleChanged}
          input={<OutlinedInput />}
        >
          {uniqueContinents.map((continent: string) => (
            <MenuItem key={continent} value={continent}>
              {continent}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Container>
  );
};

export default FilterDiaries;
