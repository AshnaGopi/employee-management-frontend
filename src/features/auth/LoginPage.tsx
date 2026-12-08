
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useAppDispatch } from "../../hooks/reduxHooks";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "./authService";
import { setCredentials } from "./authSlice";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch=useAppDispatch();
  const navigate=useNavigate();
  const loginMutation=useMutation({
    mutationFn:loginUser,
    onSuccess:(data)=>{
        dispatch(setCredentials(data.token));
        navigate("/dashboard");
    },
    onError:(error)=>{
        console.error("Login failed",error);
    }
  })

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

   loginMutation.mutate({
    email,password
   })
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
          <Typography  variant="h4"  sx={{fontWeight: "bold",textAlign:"center" }} >
            Employee Management
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, mb: 3, textAlign :"center" }}
          >
            Sign in to your account
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <Button
  fullWidth
  type="submit"
  variant="contained"
  size="large"
  sx={{ mt: 3 }}
  disabled={loginMutation.isPending}
>
  {loginMutation.isPending ? "Logging in..." : "Login"}
</Button>
{loginMutation.isError && (
  <Typography color="error" sx={{ mt: 2 }}>
    Invalid email or password. Please try again.
  </Typography>
)}
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default LoginPage;
