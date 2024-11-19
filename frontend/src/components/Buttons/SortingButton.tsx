import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { Box, Collapse, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { useState } from 'react';
import { useFilterStore } from '../../store/DiariesChangeStore';

const SortingButton = () => {
  const [open, setOpen] = useState(false);
  const { setSorting } = useFilterStore();
  const { setOffset } = useFilterStore();

  const handleMenu = () => {
    setOpen(!open);
  };

  const handleSorting = (criteria: string) => {
    setSorting(criteria);
    sessionStorage.setItem('sorting', criteria);
    setOffset(0);
  };

  return (
    <Box sx={{ color: 'primary.contrastText' }}>
      <List>
        <ListItemButton onClick={handleMenu}>
          <ListItemText primary="Sort by" />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </List>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={() => handleSorting('createdAt:Ascending')}>
              <ListItemText primary="Newest diaries" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={() => handleSorting('createdAt:Descending')}>
              <ListItemText primary="Oldest diaries" />
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton onClick={() => handleSorting('')}>
              <ListItemText primary="Remove sorting" />
            </ListItemButton>
          </ListItem>
        </List>
      </Collapse>
    </Box>
  );
};
export default SortingButton;
