import axiosInstance from "../../services/axiosInstance";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "../../types/auth";

export const loginUser = async (
  credentials: LoginRequest,
): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/login",
    credentials,
  );
  return response.data;
};

export const RegisterUser = async (
  userData: RegisterRequest,
): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/register",
    userData,
  );
  return response.data;
};
