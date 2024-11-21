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

/**
 * FilterButton Component
 * 
 * A functional component that provides filtering functionality for diaries.
 * Users can filter diaries by continent or country, or a combination, through a swipeable MaterialUI drawer that contains dropdown menus with the filtering options.
 * The component uses GraphQL to fetch country data.
 * 
 * @component
 * @returns {JSX.Element} - A MaterialUI button that opens a MaterialUI swipeable drawer containing dropdown menus for continent and country filtering options.
 */

export default function FilterButton() {
  // Manages the anchoring of the dropdown menus for "continent" and "country".
  const [anchorEl, setAnchorEl] = React.useState<{ [key: string]: HTMLElement | null }>({
    country: null,
    continent: null,
  });
  const continents: string[] = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Antarctica'];
  // Gets the state from the global state management for filtering.
  const { country, setCountry } = useFilterStore();
  const { continent, setContinent } = useFilterStore();
  const { setOffset } = useFilterStore();

  /**
   * Handles filter changes, and updates the global state accordingly.
   * Resets offset to 0 to refresh the display of data.
   * 
   * @param {string} newCountry - The newly selected country.
   * @param {string} newContinent - The newly selected continent.
   */
  const handleFilterChange = (newCountry: string, newContinent: string) => {
    const currentContinent = continent == newContinent ? '' : newContinent;
    const currentCountry = country == newCountry ? '' : newCountry;
    setContinent(currentContinent);
    setCountry(currentCountry);
    setOffset(0);
    setAnchorEl({ ...anchorEl, continent: null });
  };

  // State management for toggling the drawer 
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  // GraphQL query for fetching data that matches the filter criteria.
  const { loading, error: queryError, data } = useQuery(GET_COUNTRIES);

  if (loading) return <p>Loading...</p>;
  if (queryError) return <p>Error: {queryError.message}</p>;

  // Handles which dropdown menu that will open
  const handleMenuClick = (menuType: 'country' | 'continent') => (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl({ ...anchorEl, [menuType]: event.currentTarget });
  };

  // Filters the query response based on chosen continent.
  const filteredCountries = continent
    ? data?.getCountries.filter((countryItem: Country) => countryItem.Continent === continent)
    : data?.getCountries;

  // Closes all dropdown menus and the drawer.
  const handleClose = () => {
    setDrawerOpen(false);
    setAnchorEl({ country: null, continent: null });
  };

  const handleOpen = () => {
    console.log('Drawer opened');
  };

  // Booleans for managing which dropdown menus should be open.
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
                  handleFilterChange('', continentItem);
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
                  handleFilterChange(countryItem.Country, continent!);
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
