import axiosInstance from "../../config/axiosInstance";


// Login API
export const loginAPI = async (userData) => {
  const response = await axiosInstance.post(
    "/auth/login",
    userData
  );

  return response.data;
};

// Signup API
export const signupAPI = async (userData) => {
  const response = await axiosInstance.post(
    "/auth/register",
    userData
  );

  return response.data;
};
