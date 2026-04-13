import express, { Router } from 'express';
import SensorController from '../controllers/SensorController';
import type { Request, Response, NextFunction, RequestHandler } from 'express';
const sensorRouter: Router = express.Router();
const theSensorController = new SensorController();


sensorRouter.get('/index', theSensorController.getIndex);
sensorRouter.get('/create', theSensorController.getCreate);

sensorRouter.post('/create', theSensorController.postCreate);
sensorRouter.get('/remove/:id', theSensorController.getRemove);


sensorRouter.get('/index/:page', theSensorController.getIndex);
sensorRouter.get('/create/:username', theSensorController.getCreate);
sensorRouter.post('/create/:username', theSensorController.postCreate);

sensorRouter.post('/update/:id', theSensorController.postUpdate);

sensorRouter.get('/update/:id', theSensorController.getUpdate);

sensorRouter.get('/view/:id', theSensorController.getView);


export default sensorRouter;