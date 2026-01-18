import axios from "axios";
import {useEffect} from "react";

const axiosSecure = axios.create({
	baseURL: process.env.VITE_API_URL || "http://localhost:5000",
});

const useAxiosSecure = () => {
	useEffect(() => {
		axiosSecure.interceptors.request.use(
			config => {
				const token = localStorage.getItem("access-token");
				if (token) {
					config.headers.authorization = `Bearer ${token}`;
				}
				return config;
			},
			error => {
				return Promise.reject(error);
			}
		);

		axiosSecure.interceptors.response.use(
			response => response,
			async error => {
				if (
					error.response &&
					(error.response.status === 401 || error.response.status === 403)
				) {
					console.log("Unauthorized access detected.");
				}
				return Promise.reject(error);
			}
		);
	}, []);

	return axiosSecure;
};

export default useAxiosSecure;
