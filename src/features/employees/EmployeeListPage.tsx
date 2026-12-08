
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Box, Typography, Alert, CircularProgress, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, TextField, Snackbar } from "@mui/material";
import {
  DataGrid,
  type GridColDef,
  type GridPaginationModel,
  type GridSortModel,
} from "@mui/x-data-grid";

import { deleteEmployee, getEmployeesWithPagination, searchEmployees } from "./employeeService";
import { useLocation, useNavigate } from "react-router-dom";
import useDebounce from "../../hooks/useDebounce";



const EmployeeListPage = () => {
  const [paginationModel, setPaginationModel] =
    useState<GridPaginationModel>({
      page: 0,
      pageSize: 10,
    });
   const [sortModel, setSortModel] = useState<GridSortModel>([
  { field: "id", sort: "asc" },
]);
   const [searchFilters, setSearchFilters] = useState({
  firstName: "",
  lastName: "",
  email: "",
  department: "",
  minSalary: "",
  maxSalary: "",
});
const debouncedSearchFilters = useDebounce(searchFilters, 500);
const navigate = useNavigate();
const location = useLocation();
const successMessage = location.state?.successMessage;
const columns: GridColDef[] = useMemo(() => [
  { field: "id", headerName: "ID", width: 80 },
  { field: "firstName", headerName: "First Name", flex: 1 },
  { field: "lastName", headerName: "Last Name", flex: 1 },
  { field: "email", headerName: "Email", flex: 1.5 },
  { field: "department", headerName: "Department", flex: 1 },
  {
    field: "salary",
    headerName: "Salary",
    width: 130,
    valueFormatter: (value) => `₹${value}`,
  },
  {
  field: "actions",
  headerName: "Actions",
  width: 120,
  sortable: false,
  filterable: false,
  renderCell: (params) => (
    <>
    <Button
      variant="outlined"
      size="small"
      onClick={() =>
        navigate(`/employees/${params.row.id}/edit`)
      }
    >
      Edit
    </Button>
    <Button
  variant="outlined"
  color="error"
  size="small"
  onClick={() => setSelectedEmployeeId(params.row.id)}
>
  Delete
</Button>
    </>
  ),
},
], [navigate]);
const { data, isLoading, isError } = useQuery({
  queryKey: ["employees", paginationModel, debouncedSearchFilters, sortModel],

  queryFn: () => {
   const hasFilters = Object.values(debouncedSearchFilters).some(
  (value) => value.trim() !== ""
);

    if (hasFilters) {
      return searchEmployees({
        firstName: debouncedSearchFilters.firstName.trim() || undefined,
        lastName: debouncedSearchFilters.lastName.trim() || undefined,
        email: debouncedSearchFilters.email.trim() || undefined,
        department: debouncedSearchFilters.department.trim() || undefined,
        page: paginationModel.page,
        size: paginationModel.pageSize,
        minSalary: debouncedSearchFilters.minSalary
  ? Number(debouncedSearchFilters.minSalary)
  : undefined,

maxSalary: debouncedSearchFilters.maxSalary
  ? Number(debouncedSearchFilters.maxSalary)
  : undefined,
  sortBy: sortModel[0]?.field ?? "id",
direction: sortModel[0]?.sort ?? "asc",
      });
    }

   return getEmployeesWithPagination(
  paginationModel.page,
  paginationModel.pageSize,
  sortModel[0]?.field ?? "id",
  sortModel[0]?.sort ?? "asc"
);
  },
});
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);

const queryClient = useQueryClient();

const deleteMutation = useMutation({
  mutationFn: deleteEmployee,

  onSuccess: () => {
  queryClient.invalidateQueries({ queryKey: ["employees"] });
  setSelectedEmployeeId(null);

  navigate("/employees", {
    state: {
      successMessage: "Employee deleted successfully!",
    },
  });
},
});

const handleDelete = () => {
  if (selectedEmployeeId !== null) {
    deleteMutation.mutate(selectedEmployeeId);
  }
};

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

 if (isError) {
  return (
    <Alert severity="error">
      Failed to load employees. Please try again.
    </Alert>
  );
}

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4"  sx={{ mb: 3, fontWeight:"bold" }}>
        Employee Management
      </Typography>
<Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
  <Button
    variant="contained"
    onClick={() => navigate("/employees/add")}
  >
    Add Employee
  </Button>
</Box>
      <Box sx={{ height: 600, width: "100%" }}>
       <Box
  sx={{
    display: "flex",
    gap: 2,
    mb: 3,
    flexWrap: "wrap",
  }}
>
  <TextField
    label="First Name"
    size="small"
    value={searchFilters.firstName}
    onChange={(e) =>
      setSearchFilters((prev) => ({
        ...prev,
        firstName: e.target.value,
      }))
    }
  />

  <TextField
    label="Last Name"
    size="small"
    value={searchFilters.lastName}
    onChange={(e) =>
      setSearchFilters((prev) => ({
        ...prev,
        lastName: e.target.value,
      }))
    }
  />

  <TextField
    label="Email"
    size="small"
    value={searchFilters.email}
    onChange={(e) =>
      setSearchFilters((prev) => ({
        ...prev,
        email: e.target.value,
      }))
    }
  />

  <TextField
    label="Department"
    size="small"
    value={searchFilters.department}
    onChange={(e) =>
      setSearchFilters((prev) => ({
        ...prev,
        department: e.target.value,
      }))
    }
  />
  <TextField
  label="Minimum Salary"
  type="number"
  size="small"
  value={searchFilters.minSalary}
  onChange={(e) =>
    setSearchFilters((prev) => ({
      ...prev,
      minSalary: e.target.value,
    }))
  }
/>

<TextField
  label="Maximum Salary"
  type="number"
  size="small"
  value={searchFilters.maxSalary}
  onChange={(e) =>
    setSearchFilters((prev) => ({
      ...prev,
      maxSalary: e.target.value,
    }))
  }
/>
<Button
  variant="outlined"
  onClick={() =>
    setSearchFilters({
      firstName: "",
      lastName: "",
      email: "",
      department: "",
      minSalary: "",
      maxSalary: "",
    })
  }
>
  Clear Filters
</Button>
</Box>
       <DataGrid
  rows={data?.content ?? []}
  columns={columns}
  rowCount={data?.totalElements ?? 0}
  loading={isLoading}
  paginationMode="server"
  paginationModel={paginationModel}
  onPaginationModelChange={setPaginationModel}
  sortingMode="server"
  sortModel={sortModel}
  onSortModelChange={(newModel) => {
    setSortModel(newModel);
    setPaginationModel((prev) => ({
      ...prev,
      page: 0,
    }));
  }}
  localeText={{
  noRowsLabel: "No employees found.",
}}
  pageSizeOptions={[5, 10, 20]}
/>
        {deleteMutation.isError && (
  <Alert severity="error" sx={{ mt: 2 }}>
    Failed to delete employee. Please try again.
  </Alert>
)}
        <Dialog
  open={selectedEmployeeId !== null}
  onClose={() => {
    if (!deleteMutation.isPending) {
      setSelectedEmployeeId(null);
    }
  }}
>
  <DialogTitle>Delete Employee?</DialogTitle>

  <DialogContent>
    <DialogContentText>
      Are you sure you want to delete this employee?
      This action cannot be undone.
    </DialogContentText>
  </DialogContent>

  <DialogActions>
    <Button
      onClick={() => setSelectedEmployeeId(null)}
      disabled={deleteMutation.isPending}
    >
      Cancel
    </Button>

    <Button
      onClick={handleDelete}
      color="error"
      variant="contained"
      disabled={deleteMutation.isPending}
    >
      {deleteMutation.isPending ? "Deleting..." : "Delete"}
    </Button>
  </DialogActions>
</Dialog>
      </Box>
      <Snackbar
  open={Boolean(successMessage)}
  autoHideDuration={3000}
  anchorOrigin={{ vertical: "top", horizontal: "right" }}
>
  <Alert severity="success" variant="filled">
    {successMessage}
  </Alert>
</Snackbar>
    </Box>
  );
};

export default EmployeeListPage;
