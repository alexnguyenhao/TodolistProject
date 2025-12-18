import { useMutation } from "@tanstack/react-query";
import api from "@/lib/api";

// Register user
export const useRegister = () => {
  return useMutation({
    mutationFn: async (userData) => {
      const { data } = await api.post("/auth/register", userData);
      if (data.success) {
        localStorage.setItem("token", data.data.token);
      }
      return data.data;
    },
  });
};

// Login user
export const useLogin = () => {
  return useMutation({
    mutationFn: async (credentials) => {
      const { data } = await api.post("/auth/login", credentials);
      if (data.success) {
        localStorage.setItem("token", data.data.token);
      }
      return data.data;
    },
  });
};

// Logout user
export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      localStorage.removeItem("token");
      return true;
    },
  });
};
