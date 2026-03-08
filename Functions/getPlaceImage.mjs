const unsplash_access_key = ''
export const getPlaceImage = async(city) =>{
    try{
        const response = await fetch('https://api.unsplash.com/search/photos?query=${city}&per_page=1&orientation=landscape&client_id=${unsplash_access_key}');
        if(!response.ok){
            throw new Error("Unable to get the city");
        }
        const cityImage = await response.json();
        return cityImage.result[0].urls.regular;
    }
    catch(error){
        console.log(error.message);
    }
}