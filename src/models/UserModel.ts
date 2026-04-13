import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  DataTypes,
} from 'sequelize';

import storage from './storage';
import { UUID } from 'crypto';

export class User extends Model<InferAttributes<User>,InferCreationAttributes<User>> {
  declare id: CreationOptional<UUID>;
  declare username: string;
  declare email: string;
  declare password: string;
  declare role: CreationOptional<string>;
  declare phoneNumber: CreationOptional<string>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  
  static async createUserTableBy(username:string, password: string) {

 
  }
  static async findBy(username: string, password: string)
    {
      return await User.findOne({ where: { username: username, password: password} });
    }
static async findByName(username: string)
    {
      return await User.findOne({ where: { username: username} });
    }
  static async deleteBy(userid: UUID)
  {
    User.destroy({ where: { id: userid} })
  }

  getUsername(): string
  {
    return this.username;
  }
  setUsername(username: string)
  {
    this.username = username;
    this.save();
  }

  getEmail(): string
  {
    return this.email;
  }
  setEmail(email: string)
  {
    this.email = email;
    this.save();
  }


  getPassword(): string
  {
    return this.password;
  }
  setPassword(password: string)
  {
    this.password = password;
    this.save();
  }

  isAdmin(): boolean
  {
    return this.role === "admin";
  }
  isNormal(): boolean
  {
    return this.role === "normal";
  }

  getRole(): string
  {
    return this.role;
  }

  setRole(role: string)
  {
    this.role = role;
    this.save();
  }

  getPhoneNumber(): string
  {
    return this.phoneNumber;
  }

  setPhoneNumber(phoneNumber : string)
  {
    this.phoneNumber = phoneNumber;
    this.save();
  }
  
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email:{
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    
    role:{
      type: DataTypes.STRING,
      allowNull: true,
    },
    phoneNumber:{
      type: DataTypes.STRING,
      allowNull: true,
    },
    createdAt:{
      type: DataTypes.DATE,
      allowNull: true,
    },
    updatedAt:{
      type: DataTypes.DATE,
      allowNull: true,
    }
  },
  {
    sequelize: storage,
    modelName: 'User',
    tableName: 'Users', // Make sure this matches your table name
  }
);

export default User;