import axiosClient from "./axiosClient";

export const placeOrder = async (payload) => {
  const response = await axiosClient.post("/orders", payload);
  return response.data;
};

export const fetchMyOrders = async () => {
  const response = await axiosClient.get("/orders/me");
  return response.data;
};

export const cancelOrder = async (orderId) => {
  const response = await axiosClient.put(`/orders/${orderId}/cancel`);
  return response.data;
};

export const fetchOwnerOrders = async () => {
  const response = await axiosClient.get("/owner/orders");
  return response.data;
};

export const updateOwnerOrderStatus = async (orderId, payload) => {
  const response = await axiosClient.put(`/owner/orders/${orderId}/status`, payload);
  return response.data;
};

export const fetchAdminOrders = async () => {
  const response = await axiosClient.get("/admin/orders");
  return response.data;
};

export const updateAdminOrderStatus = async (orderId, payload) => {
  const response = await axiosClient.put(`/admin/orders/${orderId}/status`, payload);
  return response.data;
};
