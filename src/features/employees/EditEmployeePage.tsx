
import { useState} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

import { getEmployees, updateEmployee } from "./employeeService";
import type {
  Employee,
  UpdateEmployeeRequest,
} from "../../types/employee";
interface EditEmployeeFormProps {
  employee: Employee;
  id: string;
}

const EditEmployeeForm = ({ employee, id }: EditEmployeeFormProps) => {
  const [formData, setFormData] = useState({
    firstName: employee.firstName,
    lastName: employee.lastName,
    email: employee.email,
    department: employee.department,
    salary: String(employee.salary),
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: "",
  });

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const updateMutation = useMutation({
    mutationFn: (employeeData: UpdateEmployeeRequest) =>
      updateEmployee(Number(id), employeeData),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["employee", id] });

      navigate("/employees", {
        state: {
          successMessage: "Employee updated successfully!",
        },
      });
    },
  });
const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = event.target;

  setFormData((previous) => ({
    ...previous,
    [name]: value,
  }));

  setErrors((previous) => {
    const updatedErrors = { ...previous };

    if (name === "firstName" || name === "lastName") {
      const nameRegex = /^[A-Za-z ]+$/;

      if (!value.trim()) {
        updatedErrors[name] = `${
          name === "firstName" ? "First" : "Last"
        } name is required`;
      } else if (!nameRegex.test(value.trim())) {
        updatedErrors[name] = "Name must contain only letters";
      } else {
        updatedErrors[name] = "";
      }
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      updatedErrors.email = !value.trim()
        ? "Email is required"
        : !emailRegex.test(value.trim())
          ? "Enter a valid email address"
          : "";
    }

    if (name === "department") {
      updatedErrors.department = value.trim()
        ? ""
        : "Department is required";
    }

    if (name === "salary") {
      updatedErrors.salary = !value
        ? "Salary is required"
        : Number(value) <= 0
          ? "Salary must be greater than zero"
          : "";
    }

    return updatedErrors;
  });
};
  const validateForm = () => {
  const newErrors = {
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: "",
  };

  const nameRegex = /^[A-Za-z ]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formData.firstName.trim()) {
    newErrors.firstName = "First name is required";
  } else if (!nameRegex.test(formData.firstName.trim())) {
    newErrors.firstName = "First name must contain only letters";
  }

  if (!formData.lastName.trim()) {
    newErrors.lastName = "Last name is required";
  } else if (!nameRegex.test(formData.lastName.trim())) {
    newErrors.lastName = "Last name must contain only letters";
  }

  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!emailRegex.test(formData.email.trim())) {
    newErrors.email = "Enter a valid email address";
  }

  if (!formData.department.trim()) {
    newErrors.department = "Department is required";
  }

  if (!formData.salary) {
    newErrors.salary = "Salary is required";
  } else if (Number(formData.salary) <= 0) {
    newErrors.salary = "Salary must be greater than zero";
  }

  setErrors(newErrors);

  return Object.values(newErrors).every((error) => error === "");
};
const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const isValid = validateForm();

  if (!isValid) {
    return;
  }

  const employeeData: UpdateEmployeeRequest = {
    ...formData,
    firstName: formData.firstName.trim(),
    lastName: formData.lastName.trim(),
    email: formData.email.trim(),
    department: formData.department.trim(),
    salary: Number(formData.salary),
  };

  updateMutation.mutate(employeeData);
};
  return (
  <Box sx={{ p: 4 }}>
    <Paper elevation={3} sx={{ p: 4, maxWidth: 650, mx: "auto" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Edit Employee
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          fullWidth
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          margin="normal"
          required
          error={Boolean(errors.firstName)}
          helperText={errors.firstName}
        />

        <TextField
          fullWidth
          label="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          margin="normal"
          required
          error={Boolean(errors.lastName)}
          helperText={errors.lastName}
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          margin="normal"
          required
          error={Boolean(errors.email)}
          helperText={errors.email}
        />

        <TextField
          fullWidth
          label="Department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          margin="normal"
          required
          error={Boolean(errors.department)}
          helperText={errors.department}
        />

        <TextField
          fullWidth
          label="Salary"
          name="salary"
          type="number"
          value={formData.salary}
          onChange={handleChange}
          margin="normal"
          required
          error={Boolean(errors.salary)}
          helperText={errors.salary}
        />

        <Button
          fullWidth
          type="submit"
          variant="contained"
          size="large"
          sx={{ mt: 3 }}
          disabled={updateMutation.isPending}
        >
          {updateMutation.isPending ? "Updating..." : "Update Employee"}
        </Button>

        {updateMutation.isError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {updateMutation.error instanceof Error
              ? updateMutation.error.message
              : "Failed to update employee. Please try again."}
          </Alert>
        )}
      </Box>
    </Paper>
  </Box>
);
};
const EditEmployeePage = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["employee", id],
    queryFn: async () => {
      const employees = await getEmployees();
      return employees.find((employee) => employee.id === Number(id));
    },
    enabled: !!id,
  });

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError || !data) {
    return <Alert severity="error">Employee not found.</Alert>;
  }

  return <EditEmployeeForm employee={data} id={id!} />;
};

export default EditEmployeePage;
