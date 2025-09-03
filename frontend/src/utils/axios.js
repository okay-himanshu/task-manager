import axios from "axios";

const instance = axios.create({
  baseURL: "https://backend-62vvnsa26-himanshu0981s-projects.vercel.app/api",
});

export default instance;
