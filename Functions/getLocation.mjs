export const getLocation = (apikey) =>{
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation){
            reject("Geolocation is not supported by your browser.");
        }

        navigator.geolocation.getCurrentPosition(async (position) => {
            const {latitude , longitude } = position.coords;
            const url = `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${apikey}`;
            
            try{
                const response = await fetch(url);
                const data = await response.json();

                if (data && data.length > 0){
                    resolve(data[0].name);
                }else{
                    reject("City not found.");
                }
            }catch (error){
                reject("Error fetching city : " + error.message);
            }
        }, (error) => {
                reject("Geolocation Error: " + error.message);
        });
    });
}
    