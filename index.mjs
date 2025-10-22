import { getDogById } from "./functions/getDogById.mjs";
import { postDog } from "./functions/postDog.mjs";
import { sendResponse } from "./responses/index.mjs";

var dogs = [
    {
        id: 28374,
        breed : "Golden Retriver",
        age : 3,
        color: "Golden",
        weight_kg: 30
    },
    {
        id: 28674,
        breed : "Siberian Husky",
        age : 4,
        color: "Black and White",
        weight_kg: 25
    },
    {
        id: 22374,
        breed : "Labrador Retriver",
        age : 2,
        color: "Black",
        weight_kg: 20
    },
]

export const handler = async (event, context) => {

    const { method, path } = event.requestContext.http;
    
    if ( method === 'GET' && path === '/dog' ) {
        return sendResponse(200, dogs);
    }
    else if (method === 'POST' && path === '/dog') {
        let body;
        try {
            body = JSON.parse(event.body);
        } catch (error) {
            return sendResponse(400, {message: "invalid json" });
        }

        return postDog(dogs, body)       
    }
    else if(method === 'GET' && path.startsWith('/dog/')) { //get /dog/127463
        const dogId = path.split('/dog/')[1];

        return getDogById(dogs, dogId);
    }

    return sendResponse(405, {message: 'Method not allowed'});
}