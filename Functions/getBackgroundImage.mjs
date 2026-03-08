const unsplash_access_key = ''
export const getBackgroundImage = async(description) =>{
    try{
        const response = await fetch('https://api.unsplash.com/search/photos?query=${city}&per_page=1&orientation=landscape&client_id=${unsplash_access_key}');
        if(!response.ok){
            throw new Error("Unable to get the Background image description");
        }
        const cityImage = await response.json();
        return cityImage.result[0].urls.regular;
    }
    catch(error){
        console.log(error.message);
    }
}