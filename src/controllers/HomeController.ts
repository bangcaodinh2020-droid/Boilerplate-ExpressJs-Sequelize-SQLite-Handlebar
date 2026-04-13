import type { Request, Response } from "express";

class HomeController{
    public getIndex=(req:Request, res: Response):void =>{
        console.log("AT HOME " + req.user?.username);
             
           
          res.render("home", {isLogined: (req.isAuthenticated()),
                              username: req.user?.username,
            helpTitle:"Home",
            helpText:"This is the homepage, use the left menu to navigate the system"});
    };

    public checkPermision=(req: Request, res: Response):void =>{
          
    };

}

export default HomeController;