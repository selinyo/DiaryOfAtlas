import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
//@ts-expect-error The Icon is found, but it says it isn't
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
//@ts-expect-error The Icon is found, but it says it isn't
import PublicIcon from '@mui/icons-material/Public';
import { useColorScheme } from '@mui/material';
import ContrastIcon from '@mui/icons-material/Contrast';
import CreateIcon from '@mui/icons-material/Create';
//@ts-expect-error The Icon is found, but it says it isn't
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GreenModeButton from './Buttons/GreenModeButton';

/**
 * The Object allows a fast and local rendering of different menu items
 * by easily mapping them all out and rendering them.
 * @type {Object}
 * */
const pages = [
  { label: 'Explore', path: '/ExplorePage', icon: LocalLibraryIcon },
  { label: 'Create', path: '/CreatePage', icon: CreateIcon },
  { label: 'Favorite', path: '/FavoritePage', icon: FavoriteIcon },
];

/**
 * The `Navbar` component is a responsive navigation bar that uses Routing to allow
 * quick access to different pages  such as 'Explore', 'Create', and 'Favorite'.
 * As well as holding dark mode functionality and smaller screen compatiability.
 * This makes it dynamic and length allowing it to be used in every page without problem.
 *
 * @component
 */
function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  /**
   * Opens the navigation menu on small screens.
   *
   * @param {React.MouseEvent<HTMLElement>} event - The click event that triggers the menu opening.
   */
  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  /**
   * Changes the mode based on the input,
   * a simple back and forth with no selectability
   *
   */
  const handleModeSwitch = () => {
    if (mode == 'light') {
      setMode('dark');
    } else {
      setMode('light');
    }
  };

  /**
   * Closes the navigation menu on small screens.
   */
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseMenuAfterNavigation = (path: string) => {
    handleCloseNavMenu();
    navigate(path);
  }

  /**
   * useColorScheme to implement the ThemeProvider.ts file
   * where all our cusstom made pallettes were created
   * this allows a consistent color scheme and a nice flow
   * */
  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }
  return (
    <AppBar position="sticky">
      <Container
        maxWidth={false}
        sx={{
          bgcolor: 'primary.dark',
          color: 'text.primary',
          overflow: 'hidden',
        }}
      >
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            noWrap
            onClick={() => navigate('/')}
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              '&:hover': { color: 'secondary.light' },
              textDecoration: 'none',
              '&:active': {
                backgroundColor: 'primary.dark',
                color: 'secondary.light',
              },
              cursor: 'pointer',
            }}
          >
            <PublicIcon
              sx={{
                display: { xs: 'none', md: 'flex' },
                mr: 1,
              }}
            />
            ATLAS
          </Typography>
          {/* Small screen view menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: {
                  xs: 'block',
                  md: 'none',
                  '&:active': {
                    backgroundColor: 'primary.dark',
                    color: 'secondary.light',
                  },
                },
              }}
            >
              {pages.map((page) => {
                const Icon = page.icon;
                return (
                  <MenuItem aria-label={page.label} key={page.label} onClick={() => handleCloseMenuAfterNavigation(page.path)}>
                    <Icon
                      sx={{
                        margin: '0',
                      }}
                    />
                    <Typography
                      sx={{
                        textAlign: 'center',
                        padding: '1vw',
                      }}
                    >
                      {page.label}
                    </Typography>
                  </MenuItem>
                );
              })}
            </Menu>
          </Box>

          <Typography
            variant="h5"
            noWrap
            onClick={() => navigate('/')}
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              '&:hover': { color: 'red' },
              textDecoration: 'none',
              '&:active': {
                backgroundColor: 'primary.dark',
                color: 'secondary.light',
              },
              cursor: 'pointer',
            }}
          >
            <PublicIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
            ATLAS
          </Typography>
          {/* Desktop navigation menu, with all different options displayed as buttons */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => {
              const Icon = page.icon;
              return (
                <Button
                  id={page.label}
                  key={page.label}
                  aria-label={page.label}
                  onClick={() => navigate(page.path)}
                  sx={{ my: 2, color: 'inherit', display: 'block' }}
                >
                  <Icon />
                  {page.label}
                </Button>
              );
            })}
          </Box>
          <Button id={mode} onClick={handleModeSwitch}>
            <ContrastIcon />
          </Button>

          <GreenModeButton />
          <Box
            sx={{
              bgcolor: 'inherit',
              flexGrow: 0,
            }}
          ></Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
