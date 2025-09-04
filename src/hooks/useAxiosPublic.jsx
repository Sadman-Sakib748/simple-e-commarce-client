import axios from 'axios';

const axiosPublic = axios.create({
    baseURL: 'https://e-commerce-platform-server-brown.vercel.app',

});
const useAxiosPublic = () => {
    return axiosPublic;
};

export default useAxiosPublic;