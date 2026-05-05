import axios from "axios";

const API = axios.create({
    baseURL: 'http://localhost:3001/service',
    timeout: 1000,
    headers: {
        'Accept': 'Application/json'
    }
})

API.interceptors.response.use(
    (response) => response, 
    async (error) => {
        if(error?.response?.status === 401){
            window.location.href = "/"
        }
    } 
)

export default API