import { Router } from "express";
import homePageRouter from './homePage.router.js';
import { notFoundPage } from "../controllers/notFoundPage.controller.js";

const router = Router();

router.use('/', homePageRouter)
router.get('/:slug', notFoundPage)

export default router