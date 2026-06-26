import { Router } from "express";
import {basicJokeController,paramJokeController} from "../controllers/jokes.info.controller.js"
import { apiJokesController } from "../controllers/jokes.api.controller.js";

const router = Router();

router.get('/jokes',basicJokeController)
router.get('/jokes/:id',paramJokeController)
router.get('/api/:save',apiJokesController)

export default router