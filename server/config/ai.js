import {createOpenRouter} from "@openrouter/ai-sdk-provider";

//connect to open router
export function getLanguageModel(){
const apiKey=process.env.OPENROUTER_API_KEY;

if(apiKey==null){
    console.log("OPENROUTER_API_KEY is not provided ");
}

const baseURL=process.env.OPENROUTER_BASE_URL;

if(baseURL==null){
    console.log("OPENROUTER_API_KEY is not provided ");
}
const openrouter = createOpenRouter({apiKey, ...(baseURL ? {baseURL} : {})});

return openrouter(process.env.OPENROUTER_MODEL_NAME);

}


