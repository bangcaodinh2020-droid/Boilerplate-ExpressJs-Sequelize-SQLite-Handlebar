import type { Request, Response } from "express";

class InfoController{
    public getAbout=(req:Request, res: Response):void =>{
          res.render("infos/about",{
            isLogined: req.isAuthenticated(),
            username: req.user?.username,
            helpTitle:"About",
            helpText:"Here you can read about how to use the sensor system"
          });
    };

    public getHelp=(req: Request, res: Response):void =>{
          res.render("infos/help");
          
    };  

    public getTienSi=(req: Request, res: Response):void =>{
          res.render("infos/tiensi");
          
    };  
     public getDoanhnhan=(req: Request, res: Response):void =>{
          res.render("infos/doanhnhan");
          
    };  
     public getDongho=(req: Request, res: Response):void =>{
          res.render("infos/dongho");
          
    };  
     public getNhanvat=(req: Request, res: Response):void =>{
          res.render("infos/nhanvat");
          
    };  
     public getTuonglinh=(req: Request, res: Response):void =>{
          res.render("infos/tuonglinh");
          
    };  

}

export default InfoController;