import axiosClient from "./axiosClient";

export const registerUser = async (payload) => {
  const response = await axiosClient.post("/auth/register/user", payload);
  return response.data;
};

export const registerOwner = async (payload) => {
  const response = await axiosClient.post("/auth/register/owner", payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await axiosClient.post("/auth/login", payload);
  return response.data;
};
