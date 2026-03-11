import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PaymentsIcon from '@mui/icons-material/Payments';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  adminAnalyticsRoute,
  adminMenusRoute,
  adminDishesRoute,
  adminStaffRoute,
  adminTablesRoute,
  adminFinancialReportsRoute,
  adminPayrollRoute,
  adminExpensesRoute,
} from 'basics/constants/routes.constants.ts';

const drawerWidth = 240;

const menuItems = [
  { label: 'Аналітика', path: adminAnalyticsRoute, icon: <AnalyticsIcon /> },
  { label: 'Фінансові звіти', path: adminFinancialReportsRoute, icon: <AccountBalanceIcon /> },
  { label: 'Зарплати', path: adminPayrollRoute, icon: <PaymentsIcon /> },
  { label: 'Витрати', path: adminExpensesRoute, icon: <ReceiptLongIcon /> },
  { label: 'Меню', path: adminMenusRoute, icon: <MenuBookIcon /> },
  { label: 'Страви', path: adminDishesRoute, icon: <RestaurantIcon /> },
  { label: 'Персонал', path: adminStaffRoute, icon: <PeopleIcon /> },
  { label: 'Столи', path: adminTablesRoute, icon: <TableRestaurantIcon /> },
];

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={
        {
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#1f2937',
            color: '#f9fafb',
          },
        }
      }
    >
      <Toolbar>
        <Typography variant="h6" noWrap sx={ { fontWeight: 700 } }>
          Адміністрування
        </Typography>
      </Toolbar>
      <Box sx={ { overflow: 'auto' } }>
        <List>
          {
            menuItems.map((item) => {
              const isActive = location.pathname === item.path
              || (item.path === adminAnalyticsRoute && location.pathname === '/administration');

              return (
                <ListItem key={ item.label } disablePadding>
                  <ListItemButton
                    onClick={ () => navigate(item.path) }
                    sx={
                      {
                        backgroundColor: isActive ? '#374151' : 'transparent',
                        '&:hover': { backgroundColor: '#374151' },
                      }
                    }
                  >
                    <ListItemIcon sx={ { color: isActive ? '#60a5fa' : '#9ca3af' } }>
                      { item.icon }
                    </ListItemIcon>
                    <ListItemText
                      primary={ item.label }
                      sx={
                        {
                          '& .MuiListItemText-primary': {
                            fontWeight: isActive ? 600 : 400,
                            color: isActive ? '#f9fafb' : '#d1d5db',
                          },
                        }
                      }
                    />
                  </ListItemButton>
                </ListItem>
              );
            })
          }
        </List>
      </Box>
    </Drawer>
  );
};

export default AdminSidebar;
