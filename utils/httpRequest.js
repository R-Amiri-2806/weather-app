import { showModal } from "./modal.js";

const URL_BASE = "https://api.openweathermap.org/data/2.5";
const API_KEY = "67eb7f60b0ef0246bbcf7a40afff146b";

const getWeatherDate = async (type, data) => {
    let url = null;
    
    switch (type) {
        case "current":
            if(typeof data === "string") {
                url = `${URL_BASE}/weather?q=${data}&appid=${API_KEY}&units=metric`;
            } else {
                url = `${URL_BASE}/weather?lat=${data.latitude}&lon=${data.longitude}&appid=${API_KEY}&units=metric`;
            }
            break;
        case "forecast":
            if(typeof data === "string") {
                url = `${URL_BASE}/forecast?q=${data}&appid=${API_KEY}&units=metric`;
            } else {
                url = `${URL_BASE}/forecast?lat=${data.latitude}&lon=${data.longitude}&appid=${API_KEY}&units=metric`;
            }
            break;
        default:
            url = `${URL_BASE}/weather?q=tehran&appid=${API_KEY}&units=metric`;
            break;
    }

    try {
        const response = await fetch(url);
        const json = await response.json();
        if(+json.cod === 200){
            return json;
        } else {
            showModal(json.message);
        }
        
    } catch (error) {
        showModal("An Error Occured when fetchinhg data");
    }
    
}

export default getWeatherDate;