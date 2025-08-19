import { Request, Response, NextFunction } from "express";
import { Course } from "../models/course.js";
import { createSlug, mess, response, isLikelyImageUrl, validator } from "../utils/index.js";

const getCreateCourse = (req: Request, res: Response): void => {
    res.render("createCourse");
};

const postCreateCourse = async (req: Request, res: Response) => {    
    try {
        let { image, title, description } = req.body;
        image = image.trim();
        title = title.trim();
        description = description.trim();


        // Checking null fields
        if (!image || !title || !description) {
            return response.failed(res, 400, mess.COMMON.MISSING_FIELD);
        };

        // Field validating
        const imageVal: string = validator.string(image);
        const titleVal: string = validator.string(title, "str");
        const descriptionVal: string = validator.string(description, "numAndStr");


        if (imageVal) { 
            return response.failed(res, 400, 'Image field: ' + imageVal);
        };
        if (titleVal) { 
            return response.failed(res, 400, 'Title field: ' + titleVal);
        };
        if (descriptionVal) { 
            return response.failed(res, 400, 'Description field: ' + descriptionVal);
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
