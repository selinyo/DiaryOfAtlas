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
import { useFilterStore } from '../../store/DiariesChangeStore';

export default function FilterButton() {
  const [anchorEl, setAnchorEl] = React.useState<{ [key: string]: HTMLElement | null }>({
    country: null,
    continent: null,
  });
  const continents: string[] = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Antarctica'];
  const { country, setCountry } = useFilterStore();
  const { continent, setContinent } = useFilterStore();
  const { setOffset } = useFilterStore();

  const handleFilterChange = (newCountry: string, newContinent: string) => {
    setContinent(newContinent);
    setCountry(newCountry);
    setOffset(0);
  };

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const { loading, error: queryError, data } = useQuery(GET_COUNTRIES);

  if (loading) return <p>Loading...</p>;
  if (queryError) return <p>Error: {queryError.message}</p>;

  const handleMenuClick = (menuType: 'country' | 'continent') => (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl({ ...anchorEl, [menuType]: event.currentTarget });
  };

  const filteredCountries = continent
    ? data?.getCountries.filter((countryItem: Country) => countryItem.Continent === continent)
    : data?.getCountries;

  const handleClose = () => {
    setDrawerOpen(false);
    setAnchorEl({ country: null, continent: null });
  };

  const handleOpen = () => {
    console.log('Drawer opened');
  };

  const countryOpen = Boolean(anchorEl.country);
  const continentOpen = Boolean(anchorEl.continent);

  const list = () => (
    <Box sx={{ width: 250 }} role="presentation" onKeyDown={handleClose}>
      <List>
        <ListItem>
          <Typography variant="h6">Filter by a continent:</Typography>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={handleMenuClick('continent')}>
            <ListItemIcon>
              <Button
                aria-controls={continentOpen ? 'menu1' : undefined}
                aria-haspopup="true"
                aria-expanded={continentOpen ? 'true' : undefined}
                variant="contained"
                disableElevation
                endIcon={<ArrowDownwardIcon />}
              >
                Continent
              </Button>
            </ListItemIcon>
          </ListItemButton>
          <Menu id="menu1" anchorEl={anchorEl.continent} open={continentOpen} onClose={handleClose}>
            {continents.map((continentItem: string) => (
              <MenuItem
                key={continentItem}
                selected={continent === continentItem}
                onClick={() => {

                  handleFilterChange(country!? "" : country!, continent === continentItem?"":continentItem);
                  setAnchorEl({ ...anchorEl, continent: null });
                }}
              >
                {continentItem}
              </MenuItem>
            ))}
          </Menu>
        </ListItem>
        <ListItem>
          <Typography>{continent || 'No continents selected'}</Typography>
        </ListItem>
      </List>
      <Divider />
      <List>
        <ListItem>
          <Typography variant="h6">Filter by countries:</Typography>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={handleMenuClick('country')}>
            <ListItemIcon>
              <Button
                aria-controls={countryOpen ? 'menu2' : undefined}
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
          <Menu id="menu2" anchorEl={anchorEl.country} open={countryOpen} onClose={handleClose}>
            {filteredCountries.map((countryItem: Country) => (
              <MenuItem
                key={countryItem.Country}
                selected={country === countryItem.Country}
                onClick={() => {
                  handleFilterChange(country == countryItem.Country?"":countryItem.Country, continent!);
                  setAnchorEl({ ...anchorEl, country: null });
                }}
              >
                {countryItem.Country}
              </MenuItem>
            ))}
          </Menu>
        </ListItem>
        <ListItem>
          <Typography>{country || 'No countries selected'}</Typography>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <div>
      <Button onClick={() => setDrawerOpen(true)}>FILTERS</Button>
      <SwipeableDrawer anchor="left" onOpen={handleOpen} open={drawerOpen} onClose={handleClose}>
        {list()}
      </SwipeableDrawer>
    </div>
  );
}
