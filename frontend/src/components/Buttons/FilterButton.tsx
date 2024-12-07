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
import { GET_ALL_DIARIES, GET_COUNTRIES } from '../../api/apolloQueries';
import { Country } from '../../models/ApiSchema';
import { useFilterStore } from '../../store/DiariesChangeStore';
import ResetFilterButton from './ResetFilterButton.tsx';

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
  const { country, setCountry, setOffset } = useFilterStore();
  const { continent, setContinent } = useFilterStore();

  /**
   * Handles filter changes, and updates the global state accordingly.
   * Resets offset to 0 to refresh the display of data.
   *
   * @param {string} newCountry - The newly selected country.
   * @param {string} newContinent - The newly selected continent.
   */
  const handleFilterChange = (newCountry: string, newContinent: string) => {
    setContinent(newContinent);
    setCountry(newCountry);
    localStorage.setItem('continent', newContinent);
    localStorage.setItem('country', newCountry);
    setOffset(0);
    localStorage.setItem('offset', JSON.stringify(0));
  };

  // State management for toggling the drawer
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  // GraphQL query for fetching data that matches the filter criteria.
  const { loading, error: queryError, data: countryData } = useQuery(GET_COUNTRIES);
  const { data, loading: loadingData } = useQuery(GET_ALL_DIARIES, {
    
    fetchPolicy: 'network-only',
  });

  if (loading) return <p>Loading...</p>;
  if (queryError) return <p>Error: {queryError.message}</p>;

  // Handles which dropdown menu that will open
  const handleMenuClick = (menuType: 'country' | 'continent') => (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl({ ...anchorEl, [menuType]: event.currentTarget });
  };

  // Filters the query response based on chosen continent.
  const filteredCountries = continent
    ? countryData?.getCountries.filter((countryItem: Country) => countryItem.Continent === continent)
    : countryData?.getCountries;

  const filterableContinents: Set<string> = new Set<string>();
  const filterContinent: string[] = [];
  if (loadingData) {
    console.log(loadingData);
    return 'Loading';
  } else {
    try {
      const values = Object.values(data?.getAllDiaries?.result);
      console.log(values)
      values.map((value: any) => {
        filterableContinents.add(value.continent);
      });
      filterableContinents.forEach((value: any) => filterContinent.push(value));
      console.log(values);
    } catch (e) {
      console.error(e);
    }
  }

  const filterableCountries: Set<string> = new Set<string>();
  const filterCountries: string[] = [];
  if (loadingData) {
    return 'Loading';
  } else {
    try {
      const values = Object.values(data?.getAllDiaries?.result);
      values.map((value: any) => {
        filterableCountries.add(value.country);
      });
      filterableCountries.forEach((value: any) => filterCountries.push(value));
    } catch (e) {
      console.error(e);
    }
  }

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
    <Box color={'inherit'} sx={{ width: 250, color: 'text.primary' }} role="presentation">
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
            {continents.map((continentItem: string) => {
              return filterContinent.includes(continentItem) ? (
                <MenuItem
                  key={continentItem}
                  selected={continent === continentItem}
                  onClick={() => {
                    handleFilterChange(country! ? '' : country!, continent === continentItem ? '' : continentItem);
                    setAnchorEl({ ...anchorEl, continent: null });
                  }}
                >
                  {continentItem}
                </MenuItem>
              ) : (
                <MenuItem
                  key={continentItem}
                  selected={continent === continentItem}
                  disabled
                  onClick={() => {
                    handleFilterChange(country! ? '' : country!, continent === continentItem ? '' : continentItem);
                    setAnchorEl({ ...anchorEl, continent: null });
                  }}
                >
                  {continentItem}
                </MenuItem>
              );
            })}
          </Menu>
        </ListItem>
        <ListItem>
          <Typography>{continent || 'No continents selected'}</Typography>
        </ListItem>
      </List>
      <Divider />
      <List sx={{ color: 'inherit' }}>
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
            {filteredCountries.map((countryItem: Country) => {
              return filterCountries.includes(countryItem.Country) ? (
                <MenuItem
                  key={countryItem.Country}
                  selected={country === countryItem.Country}
                  onClick={() => {
                    handleFilterChange(country == countryItem.Country ? '' : countryItem.Country, continent!);
                    setAnchorEl({ ...anchorEl, country: null });
                  }}
                >
                  {countryItem.Country}
                </MenuItem>
              ) : (
                <MenuItem
                  key={countryItem.Country}
                  selected={country === countryItem.Country}
                  disabled
                  onClick={() => {
                    handleFilterChange(country == countryItem.Country ? '' : countryItem.Country, continent!);
                    setAnchorEl({ ...anchorEl, country: null });
                  }}
                >
                  {countryItem.Country}
                </MenuItem>
              );
            })}
          </Menu>
        </ListItem>
        <ListItem>
          <Typography>{country || 'No countries selected'}</Typography>
        </ListItem>
        <Divider />
        <ListItem>
          <ResetFilterButton />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <Button
        sx={{ color: 'text.primary' }}
        aria-label={'Filter Button, Enter to Activate'}
        onClick={() => setDrawerOpen(true)}
      >
        FILTERS
      </Button>
      <SwipeableDrawer
        sx={{ color: 'text.primary' }}
        anchor="left"
        onOpen={handleOpen}
        open={drawerOpen}
        onClose={handleClose}
      >
        {list()}
      </SwipeableDrawer>
    </>
  );
}
