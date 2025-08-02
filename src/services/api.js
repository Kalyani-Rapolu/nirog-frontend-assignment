import axios from 'axios'

const API = axios.create({
  baseURL: 'https://your-api-url.com/api',
})

export const fetchAllData = () => API.get('/data-endpoint')  // Replace with real endpoint
