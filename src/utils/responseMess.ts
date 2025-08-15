import { fail } from 'assert';
import { Response } from 'express';

class response {
    static success<T = undefined>(res:Response, code: number, mess: string, data?: T) {
        return res.status(code).json({
            success: true,
            mess,
            ...(data && { data })
        })
    };

    static failed<T = undefined>(res:Response, code: number, mess: string) {
        return res.status(code).json({
            success: false,
            mess,
        })
    };
};


const mess = {
    COURSE: {
        CREATED: "The course created",
        DUPLICATE_TITLE: "This title already exists",
        INVALID_IMAGE_URL: "Image url is invalid",
    },
    COMMON: {
        INTERNAL_ERROR_SERVER: "Internal error server",
        MISSING_FIELD: "Missing filed required, Pls try again!",
    }
}

export { response, mess };