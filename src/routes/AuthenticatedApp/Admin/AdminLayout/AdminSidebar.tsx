import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FactoryIcon from '@mui/icons-material/Factory';
import InventoryIcon from '@mui/icons-material/Inventory';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PaymentsIcon from '@mui/icons-material/Payments';
import PeopleIcon from '@mui/icons-material/People';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  adminMenusRoute,
  adminDishesRoute,
  adminStaffRoute,
  adminTablesRoute,
  adminFinancialReportsRoute,
  adminPayrollRoute,
  adminExpensesRoute,
  adminIncomesRoute,
  adminIngredientsRoute,
  adminSemiFinishedProductsRoute,
  adminAIAnalyticsRoute,
} from 'basics/constants/routes.constants.ts';

const drawerWidth = 260;

const menuItems = [
  { label: 'Фінансові звіти', path: adminFinancialReportsRoute, icon: <AccountBalanceIcon /> },
  { label: 'AI Аналітика', path: adminAIAnalyticsRoute, icon: <PsychologyIcon /> },
  { label: 'Зарплати', path: adminPayrollRoute, icon: <PaymentsIcon /> },
  { label: 'Витрати', path: adminExpensesRoute, icon: <ReceiptLongIcon /> },
  { label: 'Доходи', path: adminIncomesRoute, icon: <TrendingUpIcon /> },
  { label: 'Інгредієнти', path: adminIngredientsRoute, icon: <InventoryIcon /> },
  { label: 'Напівфабрикати', path: adminSemiFinishedProductsRoute, icon: <FactoryIcon /> },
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
            backgroundColor: '#ffffff',
            borderRight: '1px solid #e2e8f0',
            top: 'auto',
            height: 'auto',
            position: 'relative',
          },
        }
      }
    >
      <Box sx={ { p: 3, borderBottom: '1px solid #f1f5f9' } }>
        <Typography
          variant="overline"
          sx={
            {
              color: '#94a3b8',
              fontWeight: 600,
              letterSpacing: '0.1em',
              fontSize: '0.7rem',
            }
          }
        >
          Панель керування
        </Typography>
      </Box>

      <Box sx={ { p: 1.5 } }>
        <List disablePadding>
          {
            menuItems.map((item) => {
              const isActive = location.pathname === item.path
              || (item.path === adminFinancialReportsRoute && location.pathname === '/administration');

              return (
                <ListItem key={ item.label } disablePadding sx={ { mb: 0.5 } }>
                  <ListItemButton
                    onClick={ () => navigate(item.path) }
                    sx={
                      {
                        borderRadius: 2,
                        py: 1.25,
                        px: 2,
                        backgroundColor: isActive ? '#f0fdf4' : 'transparent',
                        '&:hover': {
                          backgroundColor: isActive ? '#dcfce7' : '#f8fafc',
                        },
                      }
                    }
                  >
                    <ListItemIcon
                      sx={
                        {
                          minWidth: 40,
                          color: isActive ? '#16a34a' : '#94a3b8',
                        }
                      }
                    >
                      { item.icon }
                    </ListItemIcon>
                    <ListItemText
                      primary={ item.label }
                      sx={
                        {
                          '& .MuiListItemText-primary': {
                            fontWeight: isActive ? 600 : 500,
                            fontSize: '0.9rem',
                            color: isActive ? '#16a34a' : '#475569',
                          },
                        }
                      }
                    />
                    {
                      isActive && (
                        <Box
                          sx={
                            {
                              width: 4,
                              height: 24,
                              borderRadius: 2,
                              backgroundColor: '#16a34a',
                              ml: 1,
                            }
                          }
                        />
                      )
                    }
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
