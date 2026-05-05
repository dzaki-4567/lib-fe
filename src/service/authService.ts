import API from "./api"

export const auth = async (data : {
  email: string;
  password: string;
}) => {
  const response = await API.post("/auth/login", data)
  return response.data;
}