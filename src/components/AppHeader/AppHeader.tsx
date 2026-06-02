import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import RestaurantIcon from '@mui/icons-material/Restaurant';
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
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCurrentUserState } from '../../contexts/user.tsx';
import { logout } from '../../hooks/useLogout.ts';

type PagesType = {
  label: string;
  path: string;
  role: string;
};

const allPages: PagesType[] = [
  { label: 'Обслуговування', path: '/service', role: 'SERVICE' },
  { label: 'Бар', path: '/bar', role: 'BAR' },
  { label: 'Кухня', path: '/kitchen', role: 'COOK' },
  { label: 'Адміністрування', path: '/administration', role: 'ADMINISTRATION' },
];

const AppHeader = () => {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const [filteredPages, setFilteredPages] = useState<PagesType[]>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, clearUser } = useCurrentUserState();

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorElUser(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  useEffect(() => {
    setAnchorElUser(null);
  }, [user]);

  const handleLogout = () => {
    handleCloseUserMenu();
    clearUser();
    logout();
  };

  const isActivePath = (path: string) => location.pathname.startsWith(path);

  useEffect(() => {
    if (!user?.role) {
      setFilteredPages([]);
      return;
    }

    const role = user.role.toUpperCase();

    if (role === 'ADMINISTRATION' || role === 'ADMIN') {
      setFilteredPages(allPages);
      return;
    }

    setFilteredPages(allPages.filter((page) => page.role === role));
  }, [user]);

  return (
    <AppBar
      position="sticky"
      elevation={ 0 }
      sx={
        {
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }
      }
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={ { minHeight: { xs: 64, md: 70 }, px: { xs: 1, md: 2 } } }>
          <Box
            component="a"
            href="/"
            sx={
              {
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mr: 4,
                textDecoration: 'none',
              }
            }
          >
            <Box
              sx={
                {
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }
              }
            >
              <RestaurantIcon sx={ { fontSize: 22, color: '#fff' } } />
            </Box>
            <Typography
              variant="h6"
              noWrap
              sx={
                {
                  display: { xs: 'none', md: 'flex' },
                  fontWeight: 700,
                  color: '#1e293b',
                  fontSize: '1.25rem',
                  letterSpacing: '-0.01em',
                }
              }
            >
              Zesty
            </Typography>
          </Box>

          {
            user && (
              <Box sx={ { flexGrow: 1, display: { xs: 'flex', md: 'none' } } }>
                <IconButton
                  size="large"
                  aria-label="menu"
                  onClick={ handleOpenNavMenu }
                  sx={ { color: '#64748b' } }
                >
                  <MenuIcon />
                </IconButton>
                <Menu
                  id="menu-appbar"
                  anchorEl={ anchorElNav }
                  open={ Boolean(anchorElNav) }
                  onClose={ handleCloseNavMenu }
                  sx={
                    {
                      display: { xs: 'block', md: 'none' },
                      '& .MuiPaper-root': {
                        borderRadius: 2,
                        boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)',
                        mt: 1,
                      },
                    }
                  }
                >
                  {
                    filteredPages.map((page) => (
                      <MenuItem
                        key={ page.label }
                        onClick={
                          () => {
                            navigate(page.path);
                            handleCloseNavMenu();
                          }
                        }
                        sx={
                          {
                            py: 1.5,
                            px: 3,
                            ...(isActivePath(page.path) && {
                              backgroundColor: '#f0fdf4',
                              color: '#16a34a',
                            }),
                          }
                        }
                      >
                        <Typography fontWeight={ 500 }>
                          { page.label }
                        </Typography>
                      </MenuItem>
                    ))
                  }
                </Menu>
              </Box>
            )
          }

          {
            user && (
              <Box sx={ { flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 } }>
                {
                  filteredPages.map((page) => {
                    const isActive = isActivePath(page.path);
                    return (
                      <Button
                        key={ page.label }
                        onClick={ () => navigate(page.path) }
                        sx={
                          {
                            color: isActive ? '#16a34a' : '#475569',
                            fontWeight: 500,
                            px: 2.5,
                            py: 1,
                            borderRadius: 2,
                            fontSize: '0.9rem',
                            position: 'relative',
                            backgroundColor: isActive ? '#f0fdf4' : 'transparent',
                            '&:hover': {
                              backgroundColor: isActive ? '#dcfce7' : '#f1f5f9',
                            },
                          }
                        }
                      >
                        { page.label }
                      </Button>
                    );
                  })
                }
              </Box>
            )
          }

          <Box sx={ { flexGrow: { xs: 1, md: 0 } } } />

          {
            user ? (
              <Box sx={ { display: 'flex', alignItems: 'center', gap: 2 } }>
                <Typography
                  sx={
                    {
                      color: '#64748b',
                      fontWeight: 500,
                      fontSize: '0.9rem',
                      display: { xs: 'none', sm: 'block' },
                    }
                  }
                >
                  { user.login }
                </Typography>
                <Tooltip title="Профіль">
                  <IconButton onClick={ handleOpenUserMenu } sx={ { p: 0 } }>
                    <Avatar
                      sx={
                        {
                          width: 38,
                          height: 38,
                          bgcolor: '#16a34a',
                          fontWeight: 600,
                          fontSize: '0.9rem',
                        }
                      }
                    >
                      { user.login?.charAt(0).toUpperCase() || 'U' }
                    </Avatar>
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={
                    {
                      mt: 1,
                      '& .MuiPaper-root': {
                        borderRadius: 2,
                        boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)',
                        minWidth: 180,
                      },
                    }
                  }
                  anchorEl={ anchorElUser }
                  open={ Boolean(anchorElUser) }
                  onClose={ handleCloseUserMenu }
                  anchorOrigin={ { vertical: 'bottom', horizontal: 'right' } }
                  transformOrigin={ { vertical: 'top', horizontal: 'right' } }
                >
                  <Box sx={ { px: 2, py: 1.5, borderBottom: '1px solid #e2e8f0' } }>
                    <Typography fontWeight={ 600 } color="text.primary">
                      { user.login }
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      { user.role }
                    </Typography>
                  </Box>
                  <MenuItem
                    onClick={ handleLogout }
                    sx={
                      {
                        py: 1.5,
                        color: '#ef4444',
                        '&:hover': { backgroundColor: '#fef2f2' },
                      }
                    }
                  >
                    <LogoutIcon sx={ { mr: 1.5, fontSize: 20 } } />
                    <Typography fontWeight={ 500 }>Вийти</Typography>
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              <Button
                variant="contained"
                onClick={ () => navigate('/login') }
                sx={
                  {
                    background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                    fontWeight: 600,
                    px: 3,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
                    },
                  }
                }
              >
                Увійти
              </Button>
            )
          }
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default AppHeader;
