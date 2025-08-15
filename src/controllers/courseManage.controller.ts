import { Request, Response, NextFunction } from "express";
import { Course } from "../models/course.js";
import { createSlug, mess, response, isLikelyImageUrl, validator } from '../utils/index.js';

const getCreateCourse = (req: Request, res: Response): void => {
    res.render("createCourse");
};

const postCreateCourse = async (req: Request, res: Response) => {    
    try {
        let { image, title, description } = req.body;
        image = image.trim();
        title = title.trim();
        description = description.trim();


        // Checking fields
        if (!image || !title || !description) {
            return response.failed(res, 400, mess.COMMON.MISSING_FIELD);
        };


        if (!validator.string(image)) { 
            return response.failed(res, 400, "Image field is invalid");
        };
        if (!validator.string(title, "str")) { 
            return response.failed(res, 400, "Title field is invalid");
        };
        if (!validator.string(description, "str")) { 
            return response.failed(res, 400, "Description field is invalid");
        };


        // Checking image url
        if (!isLikelyImageUrl(image)) {
            return response.failed(res, 400, mess.COURSE.INVALID_IMAGE_URL);
        };


        // Checking slug to avoid duplicated
        const courseSlug = createSlug(title);
        const existingCourse = await Course.findOne({ slug: courseSlug });
        if (existingCourse) {
            return response.failed(res, 400, mess.COURSE.DUPLICATE_TITLE);
        };


        // Create a new course
        const newCourse = new Course({
            image,
            title,
            description,
            slug: courseSlug,
        });

        await newCourse.save();

        return response.success(res, 200, mess.COURSE.CREATED); 

    } catch (error) {
        console.log(error);
        return response.failed(res, 500, String(error));
    }
};

export { getCreateCourse, postCreateCourse };
