import { getAllJokes, getJokeById} from "../services/jokeGetter.js"

export const basicJokeController = (req,res) => {
    const allJokes = getAllJokes();
    res.status(200).json(allJokes);
}

export const paramJokeController = (req,res) => {
    try{
        const jokeId = parseInt(req.params.id);
        const jokeText = getJokeById(jokeId).joke;
        res.status(200).json({joke:jokeText});
    }
    catch(e){
        if (e.message == "404"){
            res.status(404).send("No joke attached to id!")
        }
    }
}