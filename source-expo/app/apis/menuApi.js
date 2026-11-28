import api from './axiosClient';

export const getMenuRequest = async (musteriid, locale = "tr") => {
  const response = await api.get("/menu/", { params: { musteriid, locale } });
  return response.data;
};
