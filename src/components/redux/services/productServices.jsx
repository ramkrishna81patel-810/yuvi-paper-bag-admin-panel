import axiosInstance from "../../config/axiosInstance";

export const addProductApi = async (userData) => {
    const response = await axiosInstance.post(
        "/product/add",
        userData
    );

    return response.data;
};


export const editProductApi = async ({ productId, productData }) => {
    const response = await axiosInstance.post(
        `/product/update/${productId}`,
        productData
    );

    return response.data;
};

export const deleteProductApi = async (productId) => {
  const response = await axiosInstance.post(
    `/product/delete/${productId}`
  );

  return response.data;
};


export const getProductApi = async ({ page, limit }) => {
    const response = await axiosInstance.get("/product/getall", {
        params: {
            page,
            limit,
        },
    });

    return response.data;
};

export const getProductByIdApi = async (productId) => {
    const response = await axiosInstance.get(`/product/getproduct/${productId}`);
    return response.data;
};
