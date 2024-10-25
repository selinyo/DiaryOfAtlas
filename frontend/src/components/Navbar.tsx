import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import PublicIcon from '@mui/icons-material/Public';
import { useColorScheme } from '@mui/material';
import ContrastIcon from '@mui/icons-material/Contrast';
import PersonIcon from '@mui/icons-material/Person';
import CreateIcon from '@mui/icons-material/Create';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import FavoriteIcon from '@mui/icons-material/Favorite';

const pages = [
  { label: 'Explore', path: '/ExplorePage', icon: LocalLibraryIcon },
  { label: 'Create', path: '/CreatePage', icon: CreateIcon },
  { label: 'Your Page', path: '/MyPage', icon: PersonIcon },
  { label: 'Favorite', path: '/FavoritePage', icon: FavoriteIcon }];

const settings = [{ label:'Profile', path:'/Profile' }, {label: 'Login',path:'/LoginPage' }];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleModeSwitch = () => {
      if(mode == 'light'){
        setMode('dark')
      }else{
        setMode('light')
      }

    }


  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  function handleCloseUserMenu() {
    setAnchorElUser(null);
  }

  function handleMenuOptions(url: string){
    handleCloseUserMenu();
    navigate(url)
  }

  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }
  return (
    <AppBar position='sticky'>
      <Container maxWidth={false} sx={{
        bgcolor: 'primary.dark',
        color: 'text.primary',
        overflow:'hidden',
      }}>
        <Toolbar disableGutters>
          <Typography
            variant='h6'
            noWrap
            onClick={()=> navigate('/')}
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              '&:hover': { color: 'secondary.light' },
              textDecoration: 'none'
            }}
          >
            <PublicIcon sx={{
              display: { xs: 'none', md: 'flex' }, mr: 1
            }} />
            ATLAS
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size='large'
              aria-label='account of current user'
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
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map((page) => {
                  const Icon = page.icon;
                  return (
                    <MenuItem key={page.label} onClick={()=> navigate(page.path)}>
                      <Icon sx={{
                        margin: '1vw',}}/>
                      <Typography  sx={{
                        textAlign: 'center',
                        padding: '1vw',
                      }}>{page.label}</Typography>
                    </MenuItem>);
                }
              )}
            </Menu>
          </Box>

          <Typography
            variant='h5'
            noWrap
            onClick={()=>navigate('/')}
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              '&:hover': { color: 'red' },
              textDecoration: 'none'
            }}
          >
            <PublicIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
            ATLAS
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => {
              const Icon = page.icon;
              return(
              <Button
              key={page.label}
              onClick={()=>navigate(page.path)}
              sx={{ my: 2, color: 'inherit', display: 'block' }}
             >
                <Icon/>
             {page.label}

            </Button>
              )}
            )}
          </Box>
          <Button id={mode} onClick={handleModeSwitch}>
            <ContrastIcon />
          </Button>
          <Box sx={{
            bgcolor: 'inherit',
            flexGrow: 0
          }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{
                bgcolor: 'inherit',
                p: 0 }}>
                <h6>SETTINGS</h6>
              </IconButton>
            </Tooltip>
            <Menu
              sx={{
                bgcolor: 'inherit',
                mt: '45px'
              }}
              id='menu-appbar'
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right'
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right'
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {settings.map((setting) => (
                <MenuItem sx={{  bgcolor: 'primary.dark'}} key={setting.label} onClick={() => handleMenuOptions(setting.path)}>
                  <Typography sx={
                    { textAlign: 'center' }}>{setting.label}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;