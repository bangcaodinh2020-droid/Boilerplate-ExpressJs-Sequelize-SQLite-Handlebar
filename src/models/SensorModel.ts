import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  DataTypes,
} from 'sequelize';

import storage from './storage';
import User from './UserModel';
import { UUID } from 'crypto';

export class Sensor extends Model<InferAttributes<Sensor>,InferCreationAttributes<Sensor>> {
  declare id: CreationOptional<UUID>;
  declare userId: CreationOptional<UUID>;
  declare title: string;
  declare description: CreationOptional<string>;
  declare manufacturer: CreationOptional<string>;
  declare value: CreationOptional<number>;
  declare type: string;
  declare location: CreationOptional<string>;
  declare price: CreationOptional<number>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  static async findBy(title: string)
    {
      return await Sensor.findOne({ where: { title: title} });
    }
  
  static async deleteBy(sensorid: UUID)
  {
    Sensor.destroy({ where: { id: sensorid} })
  }

    getTitle(): string
  {
    return this.title;
  }

  setTitle(title: string)
  {
    this.title = title;
  }

  

  getDescription(): string
  {
    return this.description;
  }
  setDescription(description: string)
  {
    this.description = description;
  }

  getManufacturer(): string
  {
    return this.manufacturer;
  }

  setManufacturer(manufacturer: string)
  {
    this.manufacturer = manufacturer;
  }

  getValue(): number
  {
    return this.value;
  }

  setValue(value: number)
  {
    this.value = value;
  }
  getType(): string
  {
    return this.type;
  }

  setType(type: string)
  {
    this.type = type;
  }

  getLocation():string
  {
    return this.location;
  }
  setLocation(location: string)
  {
    this.location = location;
  }
  


   getPrice(): number
  {
    return this.price;
  }

  setPrice(price: number)
  {
    this.price = price;
  }



}


Sensor.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      
    },
    userId: {
            type: DataTypes.UUID,
            
            references: {
              // This is a reference to another model
              model: User,
      
              // This is the column name of the referenced model
              key: 'id',
      
            },
            allowNull: false,
      
          },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    manufacturer: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    value:{
      type: DataTypes.NUMBER,
      allowNull: true,
    },
    type:{
      type: DataTypes.STRING,
      allowNull: false,
    },
    location:{
      type: DataTypes.STRING,
      allowNull: true,
    },
    price:{
      type: DataTypes.NUMBER,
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
    modelName: 'Sensor',
    tableName: 'Sensors', 
  }
);

Sensor.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

User.hasMany(Sensor, {
  foreignKey: 'userId',
  as: 'sensors'
});

export default Sensor;