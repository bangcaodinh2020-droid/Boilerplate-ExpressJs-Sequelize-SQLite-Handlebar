import express, { Router } from 'express';
import type { Request, Response, NextFunction } from "express";
import passport from 'passport';
import AuthController from '../controllers/AuthController';

const authRouter: Router = express.Router();
const theAuthController = new AuthController();

authRouter.get('/logout', theAuthController.getLogout);
authRouter.get('/signup', theAuthController.getSignup);
authRouter.post('/signup', theAuthController.postSignup);

authRouter.get('/login', theAuthController.getLogin);
authRouter.post('/login',theAuthController.postLogin, (req, res, next) => {
  passport.authenticate('local', (err:any, user:any, info:any) => {
   
    if (!user) return res.redirect('/auths/login');

    req.logIn(user, (err) => {  // ✅ This saves the user to the session
      
      return res.redirect('/sensors/index');
    });
     })(req, res, next);
});
		
export function isAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction
) {

 
  if (req.isAuthenticated())
  {
     return next();
  }
  
  res.redirect('/auths/login');
}
        
export default authRouter;