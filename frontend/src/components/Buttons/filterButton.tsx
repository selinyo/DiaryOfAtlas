import * as React from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import { Menu, MenuItem, Typography } from '@mui/material';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useQuery } from '@apollo/client';
import { GET_COUNTRIES } from '../../api/apolloQueries';
import { Country } from '../../models/ApiSchema';

interface FilterButtonProps {
  setSelectedCountry: (country: string) => void;
  setSelectedContinent: (continent: string) => void;
  selectedCountry: string;
  selectedContinent: string;
  resetOffset: () => void,
}

export default function FilterButton({
  setSelectedCountry,
  setSelectedContinent,
  selectedCountry,
  selectedContinent,
  resetOffset, 
}: FilterButtonProps) {
  const [anchorEl, setAnchorEl] = React.useState<{ [key: string]: HTMLElement | null }>({
    country: null,
    continent: null,
  });
  const continents: string[] = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Antarctica'];
  const allCountries: string[] = [];

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const { loading, error: queryError, data } = useQuery(GET_COUNTRIES);

  if (loading) return <p>Loading...</p>;
  if (queryError) return <p>Error: {queryError.message}</p>;

  const handleMenuClick = (menuType: 'country' | 'continent') => (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl({ ...anchorEl, [menuType]: event.currentTarget });
  };

  const handleClose = () => {
    setDrawerOpen(false)
    setAnchorEl({ country: null, continent: null });
  };

  const handleOpen = () => {
    console.log("Drawer opened"); 
  };

  const countryOpen = Boolean(anchorEl.country);
  const continentOpen = Boolean(anchorEl.continent);

  const handleMenuItemCountryClick = (country: Country) => {
    if (selectedCountry == country.Country) {
      setSelectedCountry('');
    } else {
      allCountries.push(country.Country)
      console.log(allCountries);
      setSelectedCountry(allCountries?.at(-1) || '');
      setSelectedContinent('');
    }
    resetOffset();
    setSelectedContinent(''); 
    handleClose();
  };

  const handleMenuItemContClick = (continent: string) => {
    if (selectedContinent === continent) {
      setSelectedContinent('');
    } else {
      setSelectedContinent(continent);
      setSelectedCountry('');
    }
    resetOffset();
    setSelectedCountry(''); 
    handleClose();
  };

  const list = () => (
    <Box sx={{ width: 250 }} role="presentation" onKeyDown={handleClose}>
      <List>
        <ListItem>
          <Typography variant="h6">Filter by a country:</Typography>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={handleMenuClick('country')}>
            <ListItemIcon>
              <Button
                aria-controls={countryOpen ? 'menu1' : undefined}
                aria-haspopup="true"
                aria-expanded={countryOpen ? 'true' : undefined}
                variant="contained"
                disableElevation
                endIcon={<ArrowDownwardIcon />}
              >
                Countries
              </Button>
            </ListItemIcon>
          </ListItemButton>
          <Menu id="menu1" anchorEl={anchorEl.country} open={countryOpen} onClose={handleClose}>
            {data?.getCountries.map((country: Country) => (
              <MenuItem
                key={country.Country}
                onClick={() => handleMenuItemCountryClick(country)}
                selected={selectedCountry === country.Country} 
              >
                {country.Country}
              </MenuItem>
            ))}
          </Menu>
        </ListItem>
        <ListItem>
          <Typography>{selectedCountry || 'No countries selected'}</Typography>
        </ListItem>
      </List>
      <Divider />
      <List>
        <ListItem>
          <Typography variant="h6">Filter by continents:</Typography>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={handleMenuClick('continent')}>
            <ListItemIcon>
              <Button
                aria-controls={continentOpen ? 'menu2' : undefined}
                aria-haspopup="true"
                aria-expanded={continentOpen ? 'true' : undefined}
                variant="contained"
                disableElevation
                endIcon={<ArrowDownwardIcon />}
              >
                Continents
              </Button>
            </ListItemIcon>
          </ListItemButton>
          <Menu id="menu2" anchorEl={anchorEl.continent} open={continentOpen} onClose={handleClose}>
            {continents.map((continent: string) => (
              <MenuItem
                key={continent}
                onClick={() => handleMenuItemContClick(continent)}
                selected={selectedContinent === continent}
              >
                {continent}
              </MenuItem>
            ))}
          </Menu>
        </ListItem>
        <ListItem>
          <Typography>{selectedContinent || 'No continents selected'}</Typography>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <div>
    <Button onClick={() => setDrawerOpen(true)}>FILTERS</Button>
    <SwipeableDrawer
      anchor='left'
      onOpen={handleOpen}
      open={drawerOpen} 
      onClose={handleClose} 
    >
      {list()}
    </SwipeableDrawer>
  </div>
  );
}
