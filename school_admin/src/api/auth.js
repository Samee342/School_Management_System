import api from "./api";

export const login = async (data) => {
  try {
    const response = await api.post("/auth/login/", data);

    return response.data;
  } catch (error) {
    console.error("Login failed:", error.response?.data || error.message);
    throw error;
  }
};
export const refreshToken=async(data)=>{
    const response=await api.post("/auth/refresh/",data)
    return response.data;
}

export const logout =async()=>{
    const response=await api.post("/auth/logout/")
    return response.data;
}
export const changePassword = async(data)=>{
    const response=await api.post("/auth/password,change/",data)
    return response.data;
}