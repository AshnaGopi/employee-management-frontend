
import { useState } from "react";
import {
    Alert,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEmployee } from "./employeeService";
import { useNavigate } from "react-router-dom";
import type { CreateEmployeeRequest } from "../../types/employee";

const AddEmployeePage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: "",
  });
  const [errors, setErrors] = useState({
  firstName: "",
  lastName: "",
  email: "",
  department: "",
  salary: "",
});
const queryClient=useQueryClient();
    const navigate=useNavigate();
    const createMutation=useMutation({
        mutationFn:createEmployee,
        onSuccess:()=>{
            queryClient.invalidateQueries({"queryKey":["employees"]});
            navigate("/employees",{  state: {
      successMessage: "Employee created successfully!",
    },})
        }
    })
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
        updatedErrors[name] = `${name === "firstName" ? "First" : "Last"} name is required`;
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

  const employeeData: CreateEmployeeRequest = {
    ...formData,
    firstName: formData.firstName.trim(),
    lastName: formData.lastName.trim(),
    email: formData.email.trim(),
    department: formData.department.trim(),
    salary: Number(formData.salary),
  };

  createMutation.mutate(employeeData);
};

  return (
    <Box sx={{ p: 4 }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 650, mx: "auto" }}>
        <Typography variant="h4" sx={{ mb: 3,  fontWeight:"bold"  }}>
          Add Employee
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
            slotProps={{
              htmlInput: { min: 0.01 },
            }}
          />

          <Button
  fullWidth
  type="submit"
  variant="contained"
  size="large"
  sx={{ mt: 3 }}
  disabled={createMutation.isPending}
>
  {createMutation.isPending ? "Adding..." : "Add Employee"}
</Button>
{createMutation.isError && (
  <Alert severity="error" sx={{ mt: 2 }}>
    Failed to add employee. Please check the details and try again.
  </Alert>
)}
        </Box>
      </Paper>
    </Box>
  );
};

export default AddEmployeePage;
