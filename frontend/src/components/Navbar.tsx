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
import LoginButton from './Buttons/LoginButton';
import { useUserSettingsStore } from '../store/UserSettingsStore';

/**
 * The Object allows a fast and local rendering of different menu items
 * by easily mapping them all out and rendering them.
 * @type {Object}
 * */
const pages = [
  { label: 'Explore', path: '/ExplorePage', icon: LocalLibraryIcon },
  { label: 'Create', path: '/CreatePage', icon: CreateIcon },
  { label: 'Favorite', path: '/FavoritePage', icon: FavoriteIcon }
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
  const { isLoggedIn } = useUserSettingsStore();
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

      document.getElementById("COLORMODEBUTTON")!.setAttribute("style", "transform: scale(-1, 1);  margin-right: 1;")
    } else {
      setMode('light');
      document.getElementById("COLORMODEBUTTON")!.setAttribute("style", "transform: scale(1, 1); margin-right: 1;")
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

  const handleCloseMenuUnlogged = () => {
    handleCloseNavMenu();
    navigate('/LoginPage');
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
    <AppBar  sx={{
      bgcolor: 'primary.dark',
      color: 'text.primary',
      overflow: 'hidden'
    }} position='sticky'
     aria-label='Navbar for all pages, with navigation to other pages on the left and darkmode/lightmode/no animation to the right.'>
     <Toolbar disableGutters>
          <Typography
            variant='h6'
            noWrap
            onClick={() => navigate('/')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                navigate('/')
              }
            }}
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
                color: 'secondary.light'
              },
              cursor: 'pointer',
              margin: '3px'
            }}
            aria-label='Clickable Icon Back to Homepage'
            tabIndex={0}

          >
            <PublicIcon
              sx={{
                display: { xs: 'none', md: 'flex' },
                margin: '3px'
              }}

            />
            ATLAS
          </Typography>
          {/* Small screen view menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size='large'
              aria-label='Dropdown menu with navigation'
              aria-controls='menu-appbar'
              aria-haspopup='true'
              onClick={handleOpenNavMenu}
              color='inherit'
            >
            <MenuIcon />
            </IconButton>
            <Menu
              id='menu-appbar'
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left'
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left'
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: {
                  xs: 'block',
                  md: 'none',
                  '&:active': {
                    backgroundColor: 'primary.dark',
                    color: 'secondary.light'
                  }
                }
              }}
            >
              {pages.map((page) => {
                const Icon = page.icon;
                return (
                  <MenuItem aria-label={`Go to ${page.label} page`}
                            key={page.label} onClick={isLoggedIn ? () => handleCloseMenuAfterNavigation(page.path) : () => handleCloseMenuUnlogged()}>
                    <Icon aria-hidden={true}
                          sx={{
                            margin: '0'
                          }}/>
                    <Typography
                      aria-label={`${page.label} Button`}
                      sx={{
                        textAlign: 'center',
                        padding: '1vw'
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
            variant='h5'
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
                color: 'secondary.light'
              },
              cursor: 'pointer'
            }}
            tabIndex={0}
            aria-label={"Clickable Icon Back to Homepage"}
          >
            <PublicIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} aria-hidden={"true"} />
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
                  aria-label={`Go to ${page.label} page`}
                  onClick={isLoggedIn ? () => navigate(page.path) : () => navigate('/LoginPage')}
                  sx={{ my: 2, color: 'inherit', display: 'block' }}
                >
                  <Icon aria-hidden={true} />
                  {page.label}
                </Button>
              );
            })}
          </Box>
          <Button sx={{
              mr: 1
          }}
            key={"COLORMODEBUTTON"} id={"COLORMODEBUTTON"} aria-label={"Lightmode or Darkmode Button"} onClick={handleModeSwitch}>
            <ContrastIcon sx={{ color: 'secondary.light'}} aria-hidden={true} />
          </Button>

          <GreenModeButton />
          <LoginButton />
          <Box
            sx={{
              bgcolor: 'inherit',
              flexGrow: 0,
            }}
          ></Box>
        </Toolbar>
    </AppBar>
  );
}

export default Navbar;
