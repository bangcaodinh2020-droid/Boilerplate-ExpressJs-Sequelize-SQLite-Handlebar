import express, { Router } from 'express';
import InfoController from '../controllers/InfoController';

const infoRouter: Router = express.Router();
const theInfoController = new InfoController();


infoRouter.get('/about', theInfoController.getAbout);
infoRouter.get('/help', theInfoController.getHelp);
infoRouter.get('/dongho', theInfoController.getDongho);
infoRouter.get('/nhanvat', theInfoController.getNhanvat);
infoRouter.get('/tiensi', theInfoController.getTienSi);
infoRouter.get('/tuonglinh', theInfoController.getTuonglinh);
infoRouter.get('/doanhnhan', theInfoController.getDoanhnhan);

export default infoRouter;