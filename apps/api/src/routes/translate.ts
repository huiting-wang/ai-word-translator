import { Router } from "express";
import { translateWordController } from "../controllers/translateController";

const translateRouter = Router();

translateRouter.post("/", translateWordController);

export { translateRouter };
