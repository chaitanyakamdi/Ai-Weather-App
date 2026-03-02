export const getAqiIndex = async (lat, lon , api_key) =>{
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${api_key}`)
        if(!response.ok){
            throw new Error(`${response.status} : ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    }catch(error){
        console.log(error.message);
    }
}