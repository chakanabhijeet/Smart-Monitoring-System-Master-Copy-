import apiClient from "@/lib/axios/client";
import { API_ENDPOINTS } from "@/config/api-endpoints";
import { useAuthStore } from "../store/auth.store";
import { normalizeLoginResponse } from "../models/auth.model";

export const authService = {
  login: async (credentials) => {
    const response = await apiClient.post(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );

    return normalizeLoginResponse(response.data);
  },

  resetPassword: async ({ oldPassword, newPassword }) => {
    const token =
      useAuthStore.getState().token ||
      (typeof window !== "undefined" ? localStorage.getItem("token") : null);

    if (!token) {
      const error = new Error("You are not logged in. Please sign in again.");
      error.response = { status: 401, data: { message: error.message } };
      throw error;
    }

    const response = await apiClient.post(
      API_ENDPOINTS.AUTH.RESET_PASSWORD,
      {
        old_password: oldPassword,
        new_password: newPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = response.data;

    if (data && typeof data === "object" && data.error) {
      const error = new Error(String(data.error));
      error.response = { status: response.status, data };
      throw error;
    }

    const message =
      typeof data === "string"
        ? data.trim()
        : data?.message || data?.msg || data?.status || "";

    return {
      message: message || "Password reset successfully.",
      raw: data,
    };
  },
};