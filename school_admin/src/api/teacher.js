import api from "./api"

export const getTeacher=async ()=>{
    const response=await api.get("/school/teachers/");
    return response.data;
}
export const getSchoolStaff=async()=>{
    const response=await api.get("/school/staff/")
    return response.data;
}

export const createTeacher=async(id,data)=>{
    const response=await api.post();
    return response.data;
}

