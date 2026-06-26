import { getJokeFromApi,addJoke } from "../services/jokeGetter.js"

export async function apiJokesController (req,res){
    try{
        const jokeText = await getJokeFromApi();
        if (req.params.save == 1){
            addJoke(jokeText);
        }
        res.status(200).json({joke:jokeText});
    }
    catch(e){
        if (e.message == "502"){
            res.status(502).send("Api did not respond");
        }
    }
}