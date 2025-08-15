import { Router } from "express";
import homePageRouter from './homePage.router.js';

const router = Router();

router.use('/', homePageRouter)

export default router