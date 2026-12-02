
// axiosinstance file-il ninn configured axios instance import cheyyunnu
import axiosInstance from "./axiosinstance";

// API request cheyyan vendi oru common function create cheyyunnu
// httpMethod = GET, POST, PUT, DELETE
// url = API endpoint
// reqBody = API-lekku send cheyyenda data
const apiService = async (httpMethod, url, reqBody) => {

    // API request-inte configuration object create cheyyunnu
    const reqConfig = {

        // Eth type request aanu ennu specify cheyyunnu
        method: httpMethod,

        // Eth API URL-lekkanu request ayakkendath ennu specify cheyyunnu
        url,

        // API-lekku send cheyyenda data ivide kodukkunnu
        data: reqBody
    }

    try {

        // Axios use cheyth API request send cheyyunnu
        // await use cheyyunnath API response varunnath vare wait cheyyan aanu
        const response = await axiosInstance(reqConfig)

        // API-il ninn kittiya response return cheyyunnu
        // Ee function call cheyyunna sthalath response use cheyyam
        return response

    } catch (err) {

        // API request-il error vannal aa error catch cheyyunnu
        // throw use cheyth error calling function-lekku pass cheyyunnu
        throw err
    }
}

// Ee function vere files-il import cheyth use cheyyan export cheyyunnu
export default apiService;
