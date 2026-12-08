
import {
    Alert,
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../employees/employeeService";

const DashboardPage = () => {


const {
  data: employees = [],
  isLoading,
  isError,
} = useQuery({
  queryKey: ["employees"],
  queryFn: getEmployees,
});
const totalEmployees = employees.length;

const totalDepartments = new Set(
  employees.map((employee) => employee.department)
).size;

const averageSalary =
  totalEmployees > 0
    ? employees.reduce(
        (total, employee) => total + employee.salary,
        0
      ) / totalEmployees
    : 0;

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ fontWeight:"bold"}}   gutterBottom>
        Dashboard
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Welcome to Employee Management System
      </Typography>
{isError && (
  <Alert severity="error" sx={{ mb: 3 }}>
    Failed to load dashboard statistics.
  </Alert>
)}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Total Employees
              </Typography>

              <Typography variant="h3" sx={{ fontWeight:"bold"}}>
                {isLoading ? "..." : totalEmployees}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Departments
              </Typography>

              <Typography sx={{ fontWeight:"bold"}}variant="h3" >
                {isLoading ? "..." : totalDepartments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Average Salary
              </Typography>

              <Typography variant="h3" sx={{ fontWeight:"bold"}} >
               {isLoading
  ? "..."
  : `₹${averageSalary.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
