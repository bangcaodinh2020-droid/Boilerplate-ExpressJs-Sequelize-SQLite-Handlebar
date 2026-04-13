import { Request, Response } from 'express';
import Sensor from '../models/SensorModel';
import User from '../models/UserModel';
import { UUID } from 'crypto';

class SensorManager {

  public static async initialize()
  {
    
  }
  public static async create(userId: UUID ,title:string, type: string, description?:string,  manufacturer?: string, value?: number, location?: string,   price?: number  ):Promise<Sensor|null> {
    try {
      console.log("USER ID ===>" + userId);
      const id: UUID = crypto.randomUUID();
      const sensor = await Sensor.create({id, userId, title, description, manufacturer, value, type, location, price });
      console.log("created sensor successfully ");
      return sensor;
    } catch (error) {
      console.log(error);
      return null
    }
  }

  public static async retrieveById(sensorId:string):Promise<Sensor| null> {
    try {
      const sensor: Sensor| null = await Sensor.findByPk(sensorId,{

        include: [
                {
                  model: User,
                  as: 'user',
                  attributes: ['id', 'username', 'role']
                }]
      });
      return sensor;
      
    } catch (error) {
      return null;
    }
  }

  public static async update(sensorId:number, title:string, description:string):Promise<Sensor|null> {
    try {
      const [updatedRows] = await Sensor.update({ title, description }, { where: { id: sensorId } });
      if (updatedRows > 0) {
        const updatedSensor = await Sensor.findByPk(sensorId);
        return updatedSensor;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  }
  public static async loadSensors(page: number, pageSize: number): Promise<Sensor[]>
  {
      const sensors =  await Sensor.findAll({ raw: true , 
                                               limit: pageSize,
                                               offset: page*pageSize,
                                              
                                              include: [
                                              {
                                                model: User,
                                                as: 'user',
                                                attributes: ['id', 'username', 'role']
                                              }
  ]
                                              });

      
      return sensors;
        
  }

  public static async delete(sensorId:string): Promise<boolean> {
    try {
      const deletedRows = await Sensor.destroy({ where: { id: sensorId } });
      if (deletedRows > 0) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
  }
}

export default SensorManager;
