import { Request, Response, NextFunction } from 'express';

const homePage = (req: Request, res: Response):void => {
    res.render("home")
}

export { homePage };