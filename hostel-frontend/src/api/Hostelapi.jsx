import axios from 'axios'


const api = axios.create({
  baseURL: "http://localhost:4000/api", 
});


//students
export const addComplaints=(obj)=>api.post("/students/complaints",obj)


//warden
export const updateComplaintStatusWarden = (id, newStatus) => {
  return api.put(`/warden/complaints/${id}`, { Status: newStatus });
};

export const getComplaintsByWarden = (block) =>
  api.get(`/warden/complaints/${block}`);


export const getStudentComplaints=(rollNo)=>{
  return api.get(`/students/complaints/${rollNo}`);
}

export default api;