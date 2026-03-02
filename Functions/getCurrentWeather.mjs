export const getCurrentWeather = async (city, unit , api_key) =>{
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${api_key}`)
        if(!response.ok){
            throw new Error(`Error : ${response.status}`);
        }
        const data = await response.json();
        return data;
    }catch(error){
        console.log(error.message);
    }
}