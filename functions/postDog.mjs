import { sendResponse } from "../responses/index.mjs";

function checkDogFormat(body) { //ToDO: check types and non empty values

    const keys = Object.keys(body);

    if( body?.id && body?.breed && body?.age && body?.color && body?.weight_kg && keys.length == 5) {
        return true;
    } else {
        return false;
    }

}

export function postDog(dogs, body) { //toDo generate ID
    if(checkDogFormat(body)) {
        dogs.push(body);

        return sendResponse(200, {success: true});
    } else {
        return sendResponse(400, {message: "Wrong data in body"});
    }
}
