import type { Request, Response, NextFunction, RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import UserManager from "../managers/UserManager";
import User from "../models/UserModel";
import { create } from "node:domain";

type IdParams = { id: string };

interface UserFormBody {
  id: string;
  username?: string;
  email?: string;
  phone?: string;
}

class UserController {
  constructor() {}

  public getIndex: RequestHandler = (req: Request, res: Response): void => {
    try {
      if (req.isUnauthenticated()) res.redirect("/auths/login");
      else {
        UserManager.loadUsers().then((users) => {
          users.map((user: any) => {
            user.isEditable = user.id === req.user?.userId;
          });

          res.render("users/index", {
            users: users,
            isLogined: req.isAuthenticated(),
            username: req.user?.username,
            helpTitle: "Users",
            helpText: "Here you can see all registered users",
          });
        });
      }
    } catch (error) {
      console.log(error);
      res.render("users/index", {
        users: [],
        helpTitle: "Users",
        helpText: "Here you can see all registered users",
      });
    }
  };

  public getView: RequestHandler<IdParams> = (req, res, next): void => {
    try {
      if (req.isUnauthenticated()) res.redirect("/auths/login");
      else {
        const id = req.params.id;
        const isOwner = req.user?.userId === id;

        UserManager.retrieveById(id).then((user) => {
          res.render("users/viewDetail", {
            isOwner: isOwner,
            isLogined: req.isAuthenticated(),
            username: req.user?.username,
            mode: "View",
            id: user?.id,
            name: user?.username,
            phone: user?.phoneNumber,
            email: user?.email,
            role: user?.role,
            updatedAt: user?.updatedAt,
            createdAt: user?.createdAt,
            helpTitle: "Users",
            helpText: "Here you can see information about specifik user",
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
        const isOwner = req.user?.userId === id;
        if (isOwner === false) res.redirect("/users/view/" + id);
        else
          UserManager.retrieveById(id).then((user) => {
            res.render("users/userForm", {
              isLogined: req.isAuthenticated(),
              username: req.user?.username,
              mode: "Edit",
              id: user?.id,
              name: user?.username,
              phone: user?.phoneNumber,
              email: user?.email,
              helpTitle: "User",
              helpText: "Here you can edit your personal information",
            });
          });
      }
    } catch (error) {
      console.log(error);
      res.redirect("back");
    }
  };

  public postUpdate: RequestHandler = (req: Request, res: Response): void => {
    const { id, username, phone, email } = req.body as UserFormBody;

    if (!id) return res.redirect("/users/index");

    UserManager.retrieveById(id).then((user: any) => {
      if (!user) return res.redirect("/users/index");
      const isOwner = req.user?.userId === id;
      const isAdmin = req.user?.role === "admin";

      if (!isOwner && !isAdmin) {
        return res.redirect("/users/index");
      }

      if (username) user?.setUsername(username);
      if (email) user?.setEmail(email);
      if (phone) user?.setPhoneNumber(phone);

      user?.save();
      return res.redirect("/users/index");
    });
  };
}

export default UserController;
