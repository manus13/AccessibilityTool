import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export const scanUrl = async (url) => {
  const res = await axios.post(`${API_BASE}/scan`, { url });
  return res.data.violations;
};
