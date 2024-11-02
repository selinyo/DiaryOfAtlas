import * as React from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Menu, MenuItem, Typography } from '@mui/material';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useQuery } from '@apollo/client';
import { GET_COUNTRIES } from '../../api/apolloQueries';
import { Country } from '../../models/ApiSchema';

type Anchor = 'left';

interface FilterButtonProps {
  setSelectedCountry: (country: string) => void;
  setSelectedContinent: (continent: string) => void;
  selectedCountry: string;
  selectedContinent: string;
}

export default function FilterButton({ setSelectedCountry, setSelectedContinent, selectedCountry, selectedContinent }: FilterButtonProps) {
  const [state, setState] = React.useState({
    left: false,
  });

  // Internal state variables to keep track of selections
  const [internalSelectedCountries, setInternalSelectedCountries] = React.useState<string[]>([]);
  const [internalSelectedContinents, setInternalSelectedContinents] = React.useState<string[]>([]);

  const continents: string[] = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Antarctica'];

  const { loading, error: queryError, data } = useQuery(GET_COUNTRIES);

  if (loading) return <p>Loading...</p>;
  if (queryError) return <p>Error: {queryError.message}</p>;

  const toggleDrawer = (anchor: Anchor, open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event &&
      event.type === 'keydown' &&
      ((event as React.KeyboardEvent).key === 'Tab' || (event as React.KeyboardEvent).key === 'Shift')
    ) {
      return;
    }
    setState({ ...state, [anchor]: open });
  };

  const [countryAnchorEl, setCountryAnchorEl] = React.useState<null | HTMLElement>(null);
  const [continentAnchorEl, setContinentAnchorEl] = React.useState<null | HTMLElement>(null);

  const countryOpen = Boolean(countryAnchorEl);
  const continentOpen = Boolean(continentAnchorEl);

  const handleCountryClick = (event: React.MouseEvent<HTMLElement>) => {
    setCountryAnchorEl(event.currentTarget);
  };

  const handleContinentClick = (event: React.MouseEvent<HTMLElement>) => {
    setContinentAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setCountryAnchorEl(null);
    setContinentAnchorEl(null);
  };

  const handleMenuItemCountryClick = (country: Country) => {
    setInternalSelectedCountries(prev =>
      prev.includes(country.Country)
        ? prev.filter(c => c !== country.Country)
        : [...prev, country.Country] 
    );
    setSelectedCountry(country.Country); 
    handleClose();
  };

  const handleMenuItemContClick = (continent: string) => {
    setInternalSelectedContinents(prev =>
      prev.includes(continent)
        ? prev.filter(c => c !== continent) 
        : [...prev, continent] 
    );
    setSelectedContinent(continent); 
    handleClose();
  };

  const list = (_anchor: string) => (
    <Box>
      <List>
        <ListItem>
          <Typography>Filter by a country:</Typography>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <Button
                aria-controls={countryOpen ? 'menu1' : undefined}
                aria-haspopup="true"
                aria-expanded={countryOpen ? 'true' : undefined}
                variant="contained"
                disableElevation
                onClick={handleCountryClick}
                endIcon={<ArrowDownwardIcon />}
              >
                Countries
              </Button>
              <Menu id="menu1" anchorEl={countryAnchorEl} open={countryOpen} onClose={handleClose}>
                {data?.getCountries.map((country: Country) => (
                  <MenuItem
                    key={country.Country}
                    onClick={() => handleMenuItemCountryClick(country)}
                    selected={internalSelectedCountries.includes(country.Country)} 
                  >
                    {country.Country}
                  </MenuItem>
                ))}
              </Menu>
            </ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem>
          <Typography>{internalSelectedCountries.join(', ') || 'No countries selected'}</Typography>
        </ListItem>
      </List>
      <Divider />
      <List>
        <ListItem>
          <Typography>Filter by continents:</Typography>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <Button
                aria-controls={continentOpen ? 'menu2' : undefined}
                aria-haspopup="true"
                aria-expanded={continentOpen ? 'true' : undefined}
                variant="contained"
                disableElevation
                onClick={handleContinentClick}
                endIcon={<ArrowDownwardIcon />}
              >
                Continents
              </Button>
              <Menu id="menu2" anchorEl={continentAnchorEl} open={continentOpen} onClose={handleClose}>
                {continents.map((continent: string) => (
                  <MenuItem
                    key={continent}
                    onClick={() => handleMenuItemContClick(continent)}
                    selected={internalSelectedContinents.includes(continent)}
                  >
                    {continent}
                  </MenuItem>
                ))}
              </Menu>
            </ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem>
          <Typography>{internalSelectedContinents.join(', ') || 'No countries selected'}</Typography>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <div>
      {(['left'] as const).map((anchor) => (
        <React.Fragment key={anchor}>
          <Button onClick={toggleDrawer(anchor, true)}>FILTERS</Button>
          <SwipeableDrawer
            anchor="left"
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            onOpen={toggleDrawer(anchor, true)}
          >
            {list(anchor)}
          </SwipeableDrawer>
        </React.Fragment>
      ))}
    </div>
  );
}
