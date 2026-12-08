
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./components/common/ProtectedRoute";
import { lazy, Suspense } from "react";

const LoginPage = lazy(() => import("./features/auth/LoginPage"));
const DashboardPage = lazy(() => import("./features/dashboard/DashboardPage"));
const EmployeeListPage = lazy(
  () => import("./features/employees/EmployeeListPage"),
);
const AddEmployeePage = lazy(
  () => import("./features/employees/AddEmployeePage"),
);
const EditEmployeePage = lazy(
  () => import("./features/employees/EditEmployeePage"),
);
import MainLayout from "./components/layout/MainLayout";

function App() {
  return (
    <BrowserRouter>
    <Suspense fallback={<div>Loading page...</div>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/" element={<Navigate to="/login" replace />} />
<Route element={<ProtectedRoute />}>
  <Route element={<MainLayout />}>
    <Route path="/dashboard" element={<DashboardPage />} />
    <Route path="/employees" element={<EmployeeListPage />} />
    <Route path="/employees/add" element={<AddEmployeePage />} />
    <Route path="/employees/:id/edit" element={<EditEmployeePage />} />
  </Route>
</Route>
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
