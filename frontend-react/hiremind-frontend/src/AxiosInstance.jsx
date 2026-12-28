import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_BASE_API
const axiosInstance = axios.create({
    baseURL : baseURL, 
})


// Request Interceptor

axiosInstance.interceptors.request.use(
    function(config){
        const acessToken = localStorage.getItem('accessToken')
        if(acessToken){
            config.headers['Authorization'] = `Bearer ${acessToken}`
        }
        return config;
    },
    function(error){
        return Promise.reject(error)
    }
);

// Response Interceptor

axiosInstance.interceptors.response.use(
    function(response){
        return response;
    },

    // Handle Failed Responses

    async function(error){
        const originalRequest = error.config;
        if(error.response.status === 401 && !originalRequest.retry){
            originalRequest.retry = true;
            const refreshToken = localStorage.getItem('refreshToken')

            try{

                const response =  await axiosInstance.post('refresh/', {refresh:refreshToken})
                localStorage.setItem('accessToken', response.data.access)
                originalRequest.headers['Authorization'] = `Bearer ${response.data.access}`
                return axiosInstance(originalRequest)

            }catch(error){

                localStorage.removeItem('accessToken')
                localStorage.removeItem('refreshToken')
                window.location.href = '/login'

            }
        }
        return Promise.reject(error);
        
    }
)
export default axiosInstance