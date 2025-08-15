import { Request, Response, NextFunction } from 'express';


const notFoundPage = ( req: Request, res: Response, next: NextFunction): void => {
    res.render("notFound");
};


export { notFoundPage };