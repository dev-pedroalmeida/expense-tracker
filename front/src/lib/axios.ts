import axios, { type AxiosInstance } from "axios"

const api: AxiosInstance = axios.create({
  baseURL: "http://127.0.0.1:3300",
  timeout: 3000,
})

export { api }
