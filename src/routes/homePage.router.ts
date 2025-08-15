import { Router } from 'express';
import { homePage } from '../controllers/homePage.controller.js'
import { getCreateCourse, postCreateCourse } from "../controllers/courseManage.controller.js"

const router = Router();

router.get('/', homePage);
router.get('/create-course', getCreateCourse);
router.post('/create-course', postCreateCourse);

export default router