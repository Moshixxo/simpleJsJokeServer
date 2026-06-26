import { jokes } from "../dal/jokes.js";

export const getAllJokes = () => {
    return jokes;
}

export const getJokeById = (id) => {
    const obj = jokes.find(j => j.id == id);
    if (obj == undefined){
        throw new Error("404");
    }
    return obj;
}

export async function getJokeFromApi(){
    const url = "https://icanhazdadjoke.com/";
    try{
        const response = await fetch(url,{
            headers: {
                Accept: "application/json",
          },
        });
        const data = await response.json();
        return data.joke;
    }
    catch(e){
        throw new Error("502");
    }
}

export const addJoke = (jokeText) => {
    const len = parseInt(jokes.length);
    jokes.push({joke:jokeText,id:len});
}