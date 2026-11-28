import api from './axiosClient';

export const getByRefId = async (refid) => {
  const response = await api.get(`/declaration/refid/${encodeURIComponent(refid)}`);
  return response;
};

export const getDetailById = async (declarationid) => {
  const response = await api.get(`/declaration/${encodeURIComponent(declarationid)}`);
  return response;
};

export const listDeclarationRequest = async (musteriid, page, pageSize, filters) => {
  let data = {
    musteriid: musteriid,
    page: page,
    pageSize: pageSize,
    filters: filters,
    orderBy: "tesciltarihi",
    orderDir: "desc"
  }

  const response = await api.post("/declaration/list", data);
  return response.data;
};

export const listDeclarationYYSRequest = async (musteriid) => {
  const response = await api.get("/declaration/unapproved-yys", { params: { musteriid } });
  return response;
};

export const listDeclarationArchieveRequest = async (declarationid) => {
  const response = await api.get(`/declaration/${encodeURIComponent(declarationid)}/archives`);
  return response.data;
};

export const getDeclarationPDF = async (declarationid, archiveid) => {
  const response = await api.post(`/declaration/${encodeURIComponent(declarationid)}/archives/download`, {
    arsivIds: [archiveid]
  }, {
    responseType: 'arraybuffer',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.data;
};

export const approveYYS = async (declarationid, musteriid) => {
  const response = await api.put(`/declaration/${encodeURIComponent(declarationid)}/approve-yys`, {
    beyannameid: declarationid,
    musteriid: musteriid
  });
  return response.data;
};
