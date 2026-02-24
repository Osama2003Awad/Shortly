import axios from "axios";

const productsApi = axios.create({
  baseURL: import.meta.env.VITE_PRODUCTS_API,
});

export const getProducts = async ({ limit, skip }) => {
  const res = await productsApi.get("/products", {
    params: { limit, skip },
  });

  return res.data;
};