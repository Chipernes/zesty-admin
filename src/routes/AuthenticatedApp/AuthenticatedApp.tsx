import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import { UserRole } from '../../generated/zesty.types';
import AdminLayout from './Admin/AdminLayout/AdminLayout.tsx';
import { AIAnalytics } from './Admin/AIAnalytics/AIAnalytics.tsx';
import DishManagement from './Admin/DishManagement/DishManagement.tsx';
import Expenses from './Admin/Expenses/Expenses.tsx';
import FinancialReports from './Admin/FinancialReports/FinancialReports.tsx';
import Incomes from './Admin/Incomes/Incomes.tsx';
import Ingredients from './Admin/Ingredients/Ingredients.tsx';
import MenuManagement from './Admin/MenuManagement/MenuManagement.tsx';
import Payroll from './Admin/Payroll/Payroll.tsx';
import SemiFinishedProducts from './Admin/SemiFinishedProducts/SemiFinishedProducts.tsx';
import StaffManagement from './Admin/StaffManagement/StaffManagement.tsx';
import TableManagement from './Admin/TableManagement/TableManagement.tsx';
import Bar from './Bar/Bar.tsx';
import Home from './Home/Home';
import Kitchen from './Kitchen/Kitchen.tsx';
import NotFound from './NotFound/NotFound';
import OrderService from './Service/OrderService.tsx';
import {
  homeRoute,
  service,
  kitchenRoute,
  barRoute,
  adminRoute,
} from 'basics/constants/routes.constants.ts';

const AuthenticatedApp = () => {
  return (
    <>
      <Routes>
        <Route path="*" element={ <NotFound /> } />
        <Route path={ homeRoute } element={ <Home /> } />
        <Route
          path={ service }
          element={
            <ProtectedRoute allowedRoles={ [UserRole.SERVICE, UserRole.ADMIN, UserRole.ADMINISTRATION] }>
              <OrderService />
            </ProtectedRoute>
          }
        />
        <Route
          path={ kitchenRoute }
          element={
            <ProtectedRoute allowedRoles={ [UserRole.COOK, UserRole.ADMIN, UserRole.ADMINISTRATION] }>
              <Kitchen />
            </ProtectedRoute>
          }
        />
        <Route
          path={ barRoute }
          element={
            <ProtectedRoute allowedRoles={ [UserRole.BAR, UserRole.ADMIN, UserRole.ADMINISTRATION] }>
              <Bar />
            </ProtectedRoute>
          }
        />

        <Route
          path={ adminRoute }
          element={
            <ProtectedRoute allowedRoles={ [UserRole.ADMIN, UserRole.ADMINISTRATION] }>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={ <FinancialReports /> } />
          <Route path="financial-reports" element={ <FinancialReports /> } />
          <Route path="ai-analytics" element={ <AIAnalytics /> } />
          <Route path="payroll" element={ <Payroll /> } />
          <Route path="expenses" element={ <Expenses /> } />
          <Route path="incomes" element={ <Incomes /> } />
          <Route path="ingredients" element={ <Ingredients /> } />
          <Route path="semi-finished-products" element={ <SemiFinishedProducts /> } />
          <Route path="menus" element={ <MenuManagement /> } />
          <Route path="dishes" element={ <DishManagement /> } />
          <Route path="staff" element={ <StaffManagement /> } />
          <Route path="tables" element={ <TableManagement /> } />
        </Route>
      </Routes>
    </>
  );
};

export default AuthenticatedApp;
