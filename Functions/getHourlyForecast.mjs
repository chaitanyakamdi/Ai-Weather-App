export const getHourlyForecast = async (cityImage, unit , api_key) =>{
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${api_key}`)
        if(!response.ok){
            throw new Error(`Unable to get the hourly forecast`);
        }
        const data = await response.json();
        const today = `${data.list[0].dt_txt}`.split(" ")[0];
        const hourlyForecast = data.list.filter((data)=>{
            return `${Date.dt_txt}`.split(" ")[0] === today;
        });
        return hourlyForecast;
    }catch(error){
        console.log(error.message);
    }
}