const gemini_api_key = ''

export const getAdvice = async (temperature, description , windspeed) =>{
    const weatherReport = `Current temperature is ${temperature} C during ${description} with wind speed of ${weatherReport} km/hr`;

    const prompt = `Give short weather-related advice for someone experiencing the following weather report ${weatherReport} . Do not use symbol . Just pure text and short and straight forward .also include what kind of weather is before starting. DO not start from new Line.`;

    try{
        const response = awiat fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generativeContent?key=${gemini_api_key}`,
            {
                method:"POST",
                headers:{
                    "content-type":"application/json",
                },
                body:JSON.stringify({
                    contents:[{parts:[{text:prompt}]}],
                })
            }
        );

        if(!response.ok){
            throw new Error('${response.status}:${response.statusText}');
        }
        const data = await response.json();
        console.log(data);
        const advice = data?.condidates?.[0]?.content?.parts?.[0]?.text;
        return advice;
    }catch(err){
        console.log(err.message);
    }
}