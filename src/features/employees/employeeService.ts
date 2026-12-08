import axiosInstance from "../../services/axiosInstance";

import type {
  Employee,
  EmployeePage,
  CreateEmployeeRequest,
  UpdateEmployeeRequest,
} from "../../types/employee";

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await axiosInstance.get<Employee[]>("/employees");
  return response.data;
};

export const getEmployeesWithPagination = async (
  page: number,
  size: number,
  sortBy: string = "id",
  direction: string = "asc",
): Promise<EmployeePage> => {
  const response = await axiosInstance.get<EmployeePage>("/employees/page", {
    params: { page, size, sortBy, direction },
  });

  return response.data;
};

export const createEmployee = async (
  employee: CreateEmployeeRequest,
): Promise<Employee> => {
  const response = await axiosInstance.post<Employee>("/employees", employee);

  return response.data;
};

export const updateEmployee = async (
  id: number,
  employee: UpdateEmployeeRequest,
): Promise<Employee> => {
  const response = await axiosInstance.put<Employee>(
    `/employees/${id}`,
    employee,
  );

  return response.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/employees/${id}`);
};
export const searchEmployees = async (filters: {
  firstName?: string;
  lastName?: string;
  email?: string;
  department?: string;
  minSalary?: number;
  maxSalary?: number;
  page: number;
  size: number;
  sortBy?: string;
  direction?: string;
}): Promise<EmployeePage> => {
  const response = await axiosInstance.get<EmployeePage>("/employees/search", {
    params: filters,
  });

  return response.data;
};
