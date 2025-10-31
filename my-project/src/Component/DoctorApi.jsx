// src/Component/DoctorApi.js
import axios from "axios";
const BASE = "http://localhost:5000";

export const getAllDoctors = () => axios.get(`${BASE}/doctors`);
export const getDoctorById = (id) => axios.get(`${BASE}/doctors/${id}`);
export const queryDoctorByUin = (uin) => axios.get(`${BASE}/doctors?uin=${uin}`);
export const addDoctor = (data) => axios.post(`${BASE}/doctors`, data);
export const updateDoctor = (id, data) => axios.patch(`${BASE}/doctors/${id}`, data);
export const deleteDoctor = (id) => axios.delete(`${BASE}/doctors/${id}`);
export const clearAllDoctors = async () => {
  const { data } = await axios.get(`${BASE}/doctors`);
  await Promise.all(data.map((doc) => axios.delete(`${BASE}/doctors/${doc.id}`)));
};