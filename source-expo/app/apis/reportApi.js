import api from './axiosClient';
export const launchTableauReport = async (musteriid, reportid, locale) => {
  const response = await api.post("/reports/createrequest", { musteriid, reportid, locale });
  return response.data.data;
};

