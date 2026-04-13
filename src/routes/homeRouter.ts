import express, { Router } from 'express';
import HomeController from '../controllers/HomeController';

const homeRouter: Router = express.Router();
const theHomeController = new HomeController();


homeRouter.get('/', theHomeController.getIndex);
homeRouter.get('/home', theHomeController.getIndex);
homeRouter.get('/index', theHomeController.getIndex);

export default homeRouter;