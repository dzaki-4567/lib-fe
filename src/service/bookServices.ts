import API from "./api";

export const fetchBook = async () => {
    const data = await API.get('/service/book')
    return data?.data
}