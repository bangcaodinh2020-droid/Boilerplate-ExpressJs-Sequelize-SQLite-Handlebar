import type { NextFunction, Request, Response } from "express";
import bcrypt from "bcrypt";
import passport from "passport";
import UserManager from "../managers/UserManager";
import { users } from "../configs/passport";

class AuthController {

  public postLogin = (
    req: Request,
    res: Response,
    next: NextFunction,
  ): void => {
    const { username, password } = req.body;
    if (req.isAuthenticated()) return res.redirect("/sensors/index");

    UserManager.retrieveBy(username).then((user: any) => {
      if (!user) {
        return res.render("auths/loginForm", {
          message: "Invalid username or password",
          helpTitle: "Login",
          helpText:
            "Enter your username and password to login, or press the signup button to start using the sensor system",
        });
      }

      bcrypt.compare(password, user.password).then((isMatch) => {
        if (!isMatch) {
          return res.render("auths/loginForm", {
            message: "Invalid username or password",
            helpTitle: "Login",
            helpText:
              "Enter your username and password to login, or press the signup button to start using the sensor system",
          });
        }

        let logedUser = users.find(
          (localUser) =>
            localUser.username == username &&
            localUser.password == user.password,
        );
        if (logedUser == undefined) {
          let role = user.username === "admin" ? "admin" : "user";
          logedUser = {
            // for local passport use later.
            id: Date.now(),
            username: user.username,
            password: user.password,
            role: role,
            userId: user.id,
          };
          users.push(logedUser);
          console.log("saved user");
        }

        return next();
      });
    });
  };

  public getLogin = (req: Request, res: Response): void => {
    res.render("auths/loginForm", {
      helpTitle: "Login",
      helpText:
        "Enter your username and password to login, or press the signup button to start using the sensor system.",
    });
  };

  public getLogout = (req: Request, res: Response): void => {
    req.logout(function (err) {
      if (err) {
      }
    });
    res.redirect("/home");
  };

  public getSignup = (req: Request, res: Response): void => {
    res.render("auths/signup", {
      helpTitle: "Signup",
      helpText: "Fill in the form to sign up and start using the sensorsystem",
    });
  };

  public postSignup = (req: Request, res: Response): void => {
    const username: string = req.body.username;
    const email: string = req.body.email;
    const phone: string = req.body.phone;
    const password: string = req.body.password;
    const confirmPassword: string = req.body.confirmPassword;

    if (password !== confirmPassword){
      return res.render("auths/signup", {
        message:"Passwords do not match",
        helpTitle:"Signup",
        helpText:"Fill in the form to sign up and start using the sensorsystem"
      })
    }

    bcrypt.hash(password, 10).then((hashedPassword) => {
      UserManager.retrieveBy(username)
        .then((user: any) => {
          if (user === null || user === undefined) {
            return UserManager.create(username, email, hashedPassword, phone).then(
              (user) => {
                var role = username === "admin" ? "admin" : "user";
                const logedUser = {
                  // for local passport use later.
                  id: Date.now(),
                  username: username,
                  password: hashedPassword,
                  role: role,
                  userId: user?.id,
                };
                users.push(logedUser);
                return user;
              },
            );
          } else return null;
        })
        .then((user: any) => {
          if (user === null || user === undefined)
            res.render("auths/signup", {
              message: "Your username is not available",
              helpTitle:"Signup",
              helpText:"Fill in the form to sign up and start using the sensorsystem"
            });
          else res.redirect("/auths/login");
        });
    });
  };
}

export default AuthController;
