import axiosClient from "./axiosClient";

export const fetchAdminDashboard = async () => {
  const response = await axiosClient.get("/admin/dashboard");
  return response.data;
};

export const fetchUsers = async () => {
  const response = await axiosClient.get("/admin/users");
  return response.data;
};

export const deleteUser = async (userId) => {
  const response = await axiosClient.delete(`/admin/users/${userId}`);
  return response.data;
};
