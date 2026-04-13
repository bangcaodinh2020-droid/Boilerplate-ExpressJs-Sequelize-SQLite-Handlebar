import express, { Router } from 'express';
import UserController from '../controllers/UserController';
import type { Request, Response, NextFunction, RequestHandler } from 'express';
const userRouter: Router = express.Router();
const theUserController = new UserController();


userRouter.get('/index', theUserController.getIndex);



userRouter.post('/update/:id', theUserController.postUpdate);
userRouter.get('/update/:id', function (req:Request, res:Response, next:NextFunction):void {
  if (req.params.title === '') next('route');
  else next();
}, theUserController.getUpdate);

userRouter.get('/view/:id', theUserController.getView);



export default userRouter;