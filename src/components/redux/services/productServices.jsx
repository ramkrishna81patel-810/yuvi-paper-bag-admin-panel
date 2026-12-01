import axiosInstance from "../../config/axiosInstance";

export const addProductApi = async (userData) => {
    const response = await axiosInstance.post(
        "/product/add",
        userData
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