import { Request, Response, NextFunction } from 'express';

import { Course } from '../models/course.js'


const homePage = async (req: Request, res: Response) => {
    const courses = await Course.find({}).lean();
    res.render("home", { courses })
}

export { homePage };