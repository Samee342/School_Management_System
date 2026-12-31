import api from "/api";

export const getStudents = async () => {
  const response = await api.get("/school/students/");
  return response.data;
};
export const getParents=async()=>{
    const response=await api.get("/school/parents/");
    return response.data;
}

export const createStudent=async(data)=>{
    const response=await api.post();
    return response.data;
}

export const updateStudents=async(id,data)=>{
 const response=await api.patch()
 return response.data;
}

export const deleteStudent=async(id)=>{
    const response=await api.delete()
    return response.data;
}
export const getAttendance=async()=>{
    const response=await api.get("/school/attendance-summary/")
    return response.data;
}
export const getAdmission=async()=>{
    const response=await api.get("/school/admission-summary/")
}