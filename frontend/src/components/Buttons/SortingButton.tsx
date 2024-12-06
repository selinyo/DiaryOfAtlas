//@ts-expect-error The Icon is found, but it says it isn't
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { Box, Collapse, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { useState } from 'react';
import { useFilterStore } from '../../store/DiariesChangeStore';

/**
 * SortingButton Component
 *
 * A functional component that provides a collapsible menu for selecting sorting critera.
 * It allows users to sort the display of diaries by date (oldest, newest), or remove sorting altogether and return to the default display.
 * "Oldest" sorts the diaries in ascending order by creation date, "newest" sorts them in descending order by creation date.
 * The selected sorting criteria is saved in SessionStorage.
 * Pagination offset is reset after a sorting criteria is selected, to refresh the displayed data.
 *
 * @component
 * @returns {JSX.Element} A MaterialUI collapsible sorting button with sorting options.
 */

const SortingButton = () => {
  // Toggles the display of the collapsible sorting option menu.
  const [open, setOpen] = useState(false);
  // Gets the state from the global state management for filtering.
  const { setSorting } = useFilterStore();
  const { setOffset } = useFilterStore();

  // Toggles the display of the collapsible sorting option menu.
  const handleMenu = () => {
    setOpen(!open);
  };

  /**
   * Updates the sorting criteria, and stores it in SessionStorage.
   * Offset is reset to refresh the displayed data.
   *
   * @param {string} criteria - The sorting criteria to apply
   */
  const handleSorting = (criteria: string) => {
    setSorting(criteria);
    sessionStorage.setItem('sorting', criteria);
    setOffset(0);
    localStorage.setItem("offset", JSON.stringify(0));
  };

  return (
    <Box aria-label={"Sorting Button"}
      sx={{ color: 'primary.contrastText' }}>
      <List>
        <ListItemButton onClick={handleMenu}>
          <ListItemText primary="Sort by" />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </List>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List>
          <ListItem disablePadding>
            <ListItemButton aria-label={"Sort by oldest Diaries"} onClick={() => handleSorting('createdAt:Ascending')}>
              <ListItemText primary="Oldest diaries" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton aria-label={"Sort by newest Diaries"} onClick={() => handleSorting('createdAt:Descending')}>
              <ListItemText primary="Newest diaries" />
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton aria-label={"Reset sorting of diaries"} onClick={() => handleSorting('')}>
              <ListItemText primary="Remove sorting" />
            </ListItemButton>
          </ListItem>
        </List>
      </Collapse>
    </Box>
  );
};
export default SortingButton;
