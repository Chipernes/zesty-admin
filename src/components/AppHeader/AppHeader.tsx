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
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLazyGetUserById from '../../basics/graphql/queries/getLazyUserById.ts';
import { logout } from '../../hooks/useLogout.ts';

// Опис доступних сторінок
const allPages = [
  { label: 'Обслуговування', path: '/service', role: 'SERVICE' },
  { label: 'Кухня', path: '/kitchen', role: 'COOK' },
  { label: 'Адміністрування', path: '/administration', role: 'ADMINISTRATION' },
];

const AppHeader = () => {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const [currentUserData, setCurrentUserData] = useState<any>(null);
  const { queryGetUserById } = useLazyGetUserById();
  const navigate = useNavigate();

  // Хендлери меню
  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorElUser(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  // Вихід користувача
  const handleLogout = () => {
    logout();
    setCurrentUserData(null);
    navigate('/login');
  };

  // Завантаження користувача з sessionStorage
  const fetchUser = async () => {
    const userDataStr = sessionStorage.getItem('user');
    if (!userDataStr) {
      setCurrentUserData(null);
      return;
    }

    try {
      const { userId } = JSON.parse(userDataStr);
      const { data } = await queryGetUserById({
        variables: { id: userId },
      });
      if (data?.findOneUser) {
        setCurrentUserData(data.findOneUser);
      } else {
        setCurrentUserData(null);
      }
    } catch (err) {
      console.error('Помилка при завантаженні користувача:', err);
      setCurrentUserData(null);
    }
  };

  // Виконується при монтуванні + якщо зміниться sessionStorage (через login/logout)
  useEffect(() => {
    fetchUser();

    const handleStorageChange = () => fetchUser();
    window.addEventListener('storage', handleStorageChange);

    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Фільтруємо сторінки за роллю
  const getFilteredPages = () => {
    if (!currentUserData?.role) return [];
    const role = currentUserData.role.toUpperCase();

    if (role === 'ADMINISTRATION') return allPages;
    return allPages.filter((page) => page.role === role);
  };

  const filteredPages = getFilteredPages();

  return (
    <AppBar
      position="static"
      sx={
        {
          backgroundColor: '#111827',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }
      }
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters className="px-4">
          { /* Лого */ }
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

          { /* Меню для мобільних */ }
          <Box sx={ { flexGrow: 1, display: { xs: 'flex', md: 'none' } } }>
            <IconButton size="large" aria-label="menu" onClick={ handleOpenNavMenu } color="inherit">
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
                filteredPages.map((page) => (
                  <MenuItem
                    key={ page.label }
                    onClick={
                      () => {
                        navigate(page.path);
                        handleCloseNavMenu();
                      }
                    }
                  >
                    <Typography textAlign="center" fontWeight={ 600 }>
                      { page.label }
                    </Typography>
                  </MenuItem>
                ))
              }
            </Menu>
          </Box>

          { /* Меню для десктопу */ }
          <Box sx={ { flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 2 } }>
            {
              filteredPages.map((page) => (
                <Button
                  key={ page.label }
                  onClick={ () => navigate(page.path) }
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
                  { page.label }
                </Button>
              ))
            }
          </Box>

          { /* Інфо про користувача */ }
          {
            currentUserData ? (
              <>
                <Box sx={ { color: '#f9fafb', fontWeight: 500, mr: 2 } }>
                Вітаємо, { currentUserData.login }
                </Box>
                <Box sx={ { flexGrow: 0 } }>
                  <Tooltip title={ currentUserData.login || 'Профіль' }>
                    <IconButton onClick={ handleOpenUserMenu } sx={ { p: 0 } }>
                      <Avatar
                        alt={ currentUserData.login || 'User' }
                        src={ currentUserData.avatarUrl || '/static/images/avatar/default.jpg' }
                      />
                    </IconButton>
                  </Tooltip>
                  <Menu
                    sx={ { mt: '10px' } }
                    anchorEl={ anchorElUser }
                    open={ Boolean(anchorElUser) }
                    onClose={ handleCloseUserMenu }
                  >
                    <MenuItem disabled>
                      <Typography textAlign="center" fontWeight={ 500 }>
                        { currentUserData.role }
                      </Typography>
                    </MenuItem>
                    <MenuItem onClick={ handleLogout }>
                      <Typography textAlign="center" fontWeight={ 500 }>
                      Вийти
                      </Typography>
                    </MenuItem>
                  </Menu>
                </Box>
              </>
            ) : (
              <Button
                variant="contained"
                onClick={ () => navigate('/login') }
                sx={
                  {
                    backgroundColor: '#2563eb',
                    color: '#fff',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': { backgroundColor: '#1e40af' },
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
