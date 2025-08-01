import axios from 'axios';
import { API_BASE_URL } from '../config';

const handleLogin = async () => {
  const res = await axios.post(`${API_BASE_URL}/auth/login`, {
    email,
    password,
  });
  console.log(res.data); // JWT or user data
};
