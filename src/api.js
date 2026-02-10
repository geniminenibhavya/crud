import axios from "axios";

const url = 'http://localhost:5000/users';

export async function getData(){
    return await axios.get(url);
}
export async function deleteData(id){
    return await axios.delete(`${url}/${id}`);
}
export async function addData(data){
    return await axios.post(url, data);
}
export async function updateData(id, data){
    return await axios.put(`${url}/${id}`, data);
}