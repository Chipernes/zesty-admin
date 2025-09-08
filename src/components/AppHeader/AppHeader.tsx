import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useState } from 'react';

const pages = ['Обслуговування', 'Кухня', 'Адміністрування'];
const settings = ['Вийти'];

const AppHeader = () => {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  return (
    <AppBar
      position="static"
      sx={ { backgroundColor: '#111827', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' } }
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters className="px-4">
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="/"
            sx={
              {
                mr: 4,
                display: { xs: 'none', md: 'flex' },
                fontWeight: 700,
                color: '#f9fafb',
                textDecoration: 'none',
                fontSize: '1.5rem',
                letterSpacing: '.1rem',
              }
            }
          >
            ZESTY
          </Typography>

          <Box sx={ { flexGrow: 1, display: { xs: 'flex', md: 'none' } } }>
            <IconButton
              size="large"
              aria-label="menu"
              onClick={ handleOpenNavMenu }
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={ anchorElNav }
              open={ Boolean(anchorElNav) }
              onClose={ handleCloseNavMenu }
              sx={ { display: { xs: 'block', md: 'none' } } }
            >
              {
                pages.map((page) => (
                  <MenuItem key={ page } onClick={ handleCloseNavMenu }>
                    <Typography textAlign="center" fontWeight={ 600 }>
                      { page }
                    </Typography>
                  </MenuItem>
                ))
              }
            </Menu>
          </Box>

          <Box sx={ { flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 2 } }>
            {
              pages.map((page) => (
                <Button
                  key={ page }
                  onClick={ handleCloseNavMenu }
                  sx={
                    {
                      color: '#f9fafb',
                      fontWeight: 600,
                      px: 3,
                      fontSize: '1rem',
                      '&:hover': { backgroundColor: '#374151' },
                    }
                  }
                >
                  { page }
                </Button>
              ))
            }
          </Box>

          <Box sx={ { flexGrow: 0 } }>
            <Tooltip title="Service">
              <IconButton onClick={ handleOpenUserMenu } sx={ { p: 0 } }>
                <Avatar alt="Обслуговування" src="/static/images/avatar/service.jpg" />
              </IconButton>
            </Tooltip>
            <Menu
              sx={ { mt: '10px' } }
              anchorEl={ anchorElUser }
              open={ Boolean(anchorElUser) }
              onClose={ handleCloseUserMenu }
            >
              {
                settings.map((setting) => (
                  <MenuItem key={ setting } onClick={ handleCloseUserMenu }>
                    <Typography textAlign="center" fontWeight={ 500 }>
                      { setting }
                    </Typography>
                  </MenuItem>
                ))
              }
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default AppHeader;
