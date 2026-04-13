import { Request, Response } from 'express';
import User from '../models/UserModel';
import { UUID } from 'crypto';

class UserManager {
  public static async create(username:string, email: string, password:string, phoneNumber:string):Promise<User|null> {
    try {
      const id: UUID = crypto.randomUUID();
      let role: string = "normal";
      if(username == "admin")
        role = "admin";

      const user = await User.create({id, username, email, password, role, phoneNumber });
      return user;
    } catch (error) {
      return null
    }
  }

   public static async retrieveBy(username:string):Promise<User|null> {
    try {
      const user:User|null = await User.findByName(username);
      
      return user;
      
    } catch (error) {
      return null;
    }
  }

  public static async retrieveByPassowrd(username:string, password:string):Promise<User|null> {
    try {
      const user:User|null = await User.findBy(username, password);
      
      return user;
      
    } catch (error) {
      return null;
    }
  }

  public static async retrieveById(userId:string):Promise<User|null> {
    try {
      const user:User|null = await User.findByPk(userId);
      
      return user;
      
    } catch (error) {
      return null;
    }
  }

  public static async loadUsers(): Promise<User[]>
    {
       
        return await User.findAll({ raw: true });
          
    }

  async update(userId:number, username:string, password:string):Promise<User|null> {
    try {
      const [updatedRows] = await User.update({ username, password }, { where: { id: userId } });
      if (updatedRows > 0) {
        const updatedUser = await User.findByPk(userId);
        return updatedUser;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  }

  async delete(userId:number): Promise<boolean> {
    try {
      const deletedRows = await User.destroy({ where: { id: userId } });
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

export default UserManager;
