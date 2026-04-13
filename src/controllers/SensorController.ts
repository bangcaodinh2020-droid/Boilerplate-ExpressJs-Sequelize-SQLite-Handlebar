import type { Request, Response, NextFunction, RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import SensorManager from "../managers/SensorManager";
import Sensor from "../models/SensorModel";
import { create } from "node:domain";

type IdParams = { id: string };
type PageParams = { page: number };

interface SensorFormBody {
  id?: string;
  title: string;
  type: string;
  description?: string;
  manufacturer?: string;
  value?: number;
  location?: string;
  price?: number;
  updateDate?: Date;
  createDate?: Date;
}

interface RenderInfo {
  mode: "Add" | "Edit";
  message:
    | "Update not successfully"
    | ""
    | "(*) title, location and type of sensor are required";
}

class SensorController {
  constructor() {
    SensorManager.initialize();
  }

  public getIndex: RequestHandler = (req: Request, res: Response): void => {
    try {
      const pageIndex = req.params.page;
      var page: any = pageIndex === undefined ? 0 : pageIndex;
      if (req.isAuthenticated() === false) res.redirect("/auths/login");
      else {
        SensorManager.loadSensors(page, 10).then((allSensors) => {
          allSensors.map((sensor: any) => {
            sensor.isOwner = sensor.userId === req.user?.userId;
            sensor.isEditable = sensor.isOwner || req.user?.role === "admin";
            sensor.author = sensor["user.username"];
          });
          console.log(allSensors);
          res.render("sensors/index", {
            page: page,
            sensors: allSensors,
            isLogined: req.isAuthenticated(),
            username: req.user?.username,
            isAdmin: req.user?.role === "admin",
            helpTitle: "Sensors",
            helpText: "Here you can see all available sensors",
          });
        });
      }
    } catch (error) {
      console.log(error);
      res.render("sensors/index", {
        sensors: [],
        helpTitle: "Sensors",
        helpText: "Here you can see all available sensors",
      });
    }
  };

  public getCreate: RequestHandler = (
    req: Request,
    res: Response,
    next: NextFunction,
  ): void => {
    try {
      if (req.isUnauthenticated()) res.redirect("/auths/login");
      else {
        const info: RenderInfo = { mode: "Add", message: "" };
        this.renderForm(req, res, info, null);
      }
    } catch (error) {
      console.log(error);
      res.redirect("back");
    }
  };

  public getRemove: RequestHandler<IdParams> = (req, res, next): void => {
    try {
      if (req.isUnauthenticated()) res.redirect("/auths/login");
      else {
        const id = req.params.id;

        SensorManager.retrieveById(id).then((sensor) => {
          if (sensor?.userId !== req.user?.userId)
            res.redirect("/sensors/index");
          else
            SensorManager.delete(id).then((result) => {
              res.redirect("/sensors/index");
            });
        });
      }
    } catch (error) {
      console.log(error);
      res.redirect("back");
    }
  };

  public postCreate: RequestHandler = (req: Request, res: Response): void => {
    const { title, type, description, manufacturer, value, location, price } =
      req.body as SensorFormBody;

    if (title && type && location) {
      const userId = req.user?.userId;
      SensorManager.create(
        userId,
        title,
        type,
        description,
        manufacturer,
        value,
        location,
        price,
      ).then((storedSensor) => {
        if (storedSensor) {
          res.redirect("/sensors/index");
        } else {
          res.redirect("/sensors/create");
        }
      });
    } else {
      const info: RenderInfo = {
        mode: "Add",
        message: "(*) title, location and type of sensor are required",
      };
      res.render("sensors/sensorForm", {
        isLogined: req.isAuthenticated(),
        username: req.user?.username,
        mode: info.mode,
        message: info.message,
        id: "",
        title: title,
        description: description,
        manufacturer: manufacturer,
        value: value,
        type: type,
        location: location,
        price: price,
        updateDate: "",
        createDate: "",
        helpTitle: "Sensors",
        helpText: "Here you can fill in or edit information about your sensor",
      });
    }
  };

  public getView: RequestHandler<IdParams> = (req, res, next): void => {
    try {
      if (req.isUnauthenticated()) res.redirect("/auths/login");
      else {
        const id = req.params.id;

        SensorManager.retrieveById(id).then((sensor: any) => {
          const isOwner = req.user?.userId === sensor.userId;
          console.log(sensor);
          res.render("sensors/viewDetail", {
            isLogined: req.isAuthenticated(),
            username: req.user?.username,
            mode: "View",
            isOwner: isOwner,
            id: sensor.id,
            title: sensor.title,
            description: sensor.description,
            manufacturer: sensor.manufacturer,
            value: sensor.value,
            type: sensor.type,
            location: sensor.location,
            price: sensor.price,
            author: sensor.user.username,
            updateDate: sensor.updatedAt,
            createDate: sensor.createdAt,
            helpTitle: "Sensors",
            helpText: "Here you can view all sensor details",
          });
        });
      }
    } catch (error) {
      console.log(error);
      res.redirect("back");
    }
  };

  public getUpdate: RequestHandler<IdParams> = (req, res, next): void => {
    try {
      if (req.isUnauthenticated()) res.redirect("/auths/login");
      else {
        const id = req.params.id;
        SensorManager.retrieveById(id).then((sensor) => {
          const isOwner = req.user?.userId === sensor?.userId;
          const isEditable = isOwner === true || req.user?.role === "admin";
          if (isEditable === false) res.redirect("/sensors/view/" + id);
          else {
            const info: RenderInfo = { mode: "Edit", message: "" };
            this.renderForm(req, res, info, sensor);
          }
        });
      }
    } catch (error) {
      console.log(error);
      res.redirect("back");
    }
  };

  public postUpdate: RequestHandler = (req: Request, res: Response): void => {
    const {
      id,
      title,
      type,
      description,
      manufacturer,
      value,
      location,
      price,
    } = req.body as SensorFormBody;

    if (id) {
      SensorManager.retrieveById(id).then((sensor) => {
        if (!sensor) return res.redirect("/sensors/index");
        const isOwner = sensor.userId === req.user?.userId;
        const isAdmin = req.user?.role === "admin";

        if (!isOwner && !isAdmin) {
          return res.redirect("/sensors/index");
        }

        if (title && type && location && sensor) {
          if (title) sensor?.setTitle(title);
          if (description) sensor?.setDescription(description);
          if (manufacturer) sensor?.setManufacturer(manufacturer);
          if (value !== undefined) sensor?.setValue(value);
          if (location) sensor?.setLocation(location);
          if (price !== undefined) sensor?.setPrice(price);
          if (type) sensor?.setType(type);

          sensor?.save();
          res.redirect("/sensors/index");
        } else {
          const info: RenderInfo = {
            mode: "Edit",
            message: "(*) title, location and type of sensor are required",
          };

          res.render("sensors/sensorForm", {
            isLogined: req.isAuthenticated(),
            username: req.user?.username,
            mode: info.mode,
            message: info.message,
            id: id,
            title: title,
            description: description,
            manufacturer: manufacturer,
            value: value,
            type: type,
            location: location,
            price: price,
            updateDate: "",
            createDate: "",
            helpTitle: "Sensors",
            helpText:
              "Here you can fill in or edit information about your sensor",
          });
        }
      });
    } else {
      // There are errors with the entered values. Render the form again.
      res.redirect("/sensors/index");
    }
  };

  public postRemove: RequestHandler = (req: Request, res: Response): void => {
    const { id } = req.body;
    if (req.user?.role === "admin") {
      if (id) {
        /*
        const storedSensors: Sensor[] | null = this.sensorManager.removeSensor(id);
        if (storedSensors) {
          res.redirect('/sensors/index');
        } else {
          res.redirect('back');
        }
          */
      } else {
        // There are errors with the entered values. Render the form again.
        res.redirect("back");
      }
    }
  };

  private renderForm(
    req: Request,
    res: Response,
    info: RenderInfo,
    sensor: Sensor | null,
  ): void {
    if (sensor) {
      res.render("sensors/sensorForm", {
        isLogined: req.isAuthenticated(),
        username: req.user?.username,
        mode: info.mode,
        message: info.message,
        id: sensor.id,
        title: sensor.title,
        description: sensor.description,
        manufacturer: sensor.manufacturer,
        value: sensor.value,
        type: sensor.type,
        location: sensor.location,
        price: sensor.price,
        updateDate: sensor.updatedAt,
        createDate: sensor.createdAt,
        helpTitle:"Sensors",
        helpText:"Here you can fill in or edit information about your sensor",
      });
    } else {
      res.render("sensors/sensorForm", {
        isLogined: req.isAuthenticated(),
        username: req.user?.username,
        mode: info.mode,
        message: info.message,
        id: "",
        title: "",
        description: "",
        manufacturer: "",
        value: "",
        type: "",
        location: "",
        price: "",
        updateDate: "",
        createDate: "",
        helpTitle:"Sensors",
        helpText:"Here you can fill in or edit information about your sensor",
      });
    }
  }
}

export default SensorController;
