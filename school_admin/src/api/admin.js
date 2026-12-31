import api from "./api";

export const getAdminDashboard = async () => {
  const response = await api.get("/school/dashboard/");
  return response.data;
};

export const getSchoolProfile = async () => {
  const response = await api.get("/school/profile/");
  return response.data;
};
export const updateSchoolProfile = async (data) => {
  const response = await api.patch(`/school/profile/`, data);
  return response.data;
};
export const getSchoolProfileImage = async (id) => {
  const response = await api.get(`/school/profile/images/${id}/`);
  return response.data;
};
export const getSchoolBranches = async () => {
  const response = await api.get("/school/branches/");
  return response.data;
};
export const getSchoolSetting = async () => {
  const response = await api.get("/school/settings/");
  return response.data;
};
export const updateSchoolSetting = async () => {
  const response = await api.patch("/school/settings/");
  return response.data;
};
export const getSchoolSubscription = async () => {
  const response = await api.get("/school/subscription/");
  return response.data;
};
export const getSchoolDocuments = async () => {
  const response = await api.get("/school/documents/");
  return response.data;
};
export const getFinance = async () => {
  const response = await api.get("/school/finance-summary/");
  return response.data;
};
export const getSchoolApproval = async () => {
  const response = await api.get("/school/approvals/");
  return response.data;
};
export const createSchoolApproval = async () => {
  const response = await api.post("/school/approvals/${id}/");
  return response.data;
};
