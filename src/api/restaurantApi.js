import axiosClient from "./axiosClient";

export const fetchRestaurants = async () => {
  const response = await axiosClient.get("/restaurants");
  return response.data;
};

export const fetchRestaurantById = async (restaurantId) => {
  const response = await axiosClient.get(`/restaurants/${restaurantId}`);
  return response.data;
};

export const fetchOwnerRestaurants = async () => {
  const response = await axiosClient.get("/owner/restaurants");
  return response.data;
};

export const createOwnerRestaurant = async (payload) => {
  const response = await axiosClient.post("/owner/restaurants", payload);
  return response.data;
};

export const updateOwnerRestaurant = async (restaurantId, payload) => {
  const response = await axiosClient.put(`/owner/restaurants/${restaurantId}`, payload);
  return response.data;
};

export const createAdminRestaurant = async (payload) => {
  const response = await axiosClient.post("/admin/restaurants", payload);
  return response.data;
};

export const updateAdminRestaurant = async (restaurantId, payload) => {
  const response = await axiosClient.put(`/admin/restaurants/${restaurantId}`, payload);
  return response.data;
};

export const deleteAdminRestaurant = async (restaurantId) => {
  const response = await axiosClient.delete(`/admin/restaurants/${restaurantId}`);
  return response.data;
};

export const fetchRestaurantMenu = async (restaurantId) => {
  const response = await axiosClient.get(`/restaurants/${restaurantId}/menu-items`);
  return response.data;
};

export const createMenuItem = async (restaurantId, payload) => {
  const response = await axiosClient.post(`/restaurants/${restaurantId}/menu-items`, payload);
  return response.data;
};

export const updateMenuItem = async (menuItemId, payload) => {
  const response = await axiosClient.put(`/menu-items/${menuItemId}`, payload);
  return response.data;
};

export const deleteMenuItem = async (menuItemId) => {
  const response = await axiosClient.delete(`/menu-items/${menuItemId}`);
  return response.data;
};
