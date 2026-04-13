/**
 * Module dependencies.
 */
import { createServer } from "http";
import express from "express";
import type { Express, Router } from "express";
import type { Request, Response, NextFunction } from "express";
import path from "node:path";
import serveFavicon from "serve-favicon";
import { engine } from "express-handlebars";
import type { ParamsDictionary } from "express-serve-static-core";
import homeRouter from "./routes/homeRouter";
import infoRouter from "./routes/infoRouter";
import authRouter, { isAuthenticated } from "./routes/authRouter";
import sensorRouter from "./routes/sensorRouter";
import userRouter from "./routes/userRouter";
import session from "express-session";
import passport from "passport";
import storage from "./models/storage";

const port = 5001;

const expressApp: Express = express();

expressApp.use(
  session({
    name: "admin.sid",
    secret: "super-secret-key",
    resave: true,
    saveUninitialized: true,
    cookie: {
      secure: false,
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);
expressApp.use(passport.initialize());
expressApp.use(passport.session());

expressApp.use(express.json());

expressApp.use(express.urlencoded({ extended: true }));

const publicDirectoryPath = path.join(__dirname, "public");
expressApp.use(express.static(publicDirectoryPath));

expressApp.use(serveFavicon(path.join(publicDirectoryPath, "favicon.jpg")));

expressApp.use("", homeRouter);
expressApp.use("/", homeRouter);
expressApp.use("/infos", infoRouter);
expressApp.use("/auths", authRouter);
expressApp.use("/sensors", isAuthenticated, sensorRouter);
expressApp.use("/users", isAuthenticated, userRouter);

// expressApp.get('/check', (req, res) => {
//   res.json({
//     user: req.user,
//     isAuthenticated: req.isAuthenticated(),
//     session: req.session
//   });
// });

expressApp.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views", "layouts"),
    partialsDir: path.join(__dirname, "views", "partials"),
    helpers: {
      if_eq: function (a: any, b: any, opts: any) {
        if (a == b) {
          return opts.fn(this);
        } else {
          return opts.inverse(this);
        }
      },
      unless_eq: function (a: any, b: any, opts: any) {
        if (a != b) {
          return opts.fn(this);
        } else {
          return opts.inverse(this);
        }
      },
    },
  }),
);

expressApp.set("view engine", "hbs");
expressApp.set("views", path.join(__dirname, "views"));

const initDatabase = async () => {
  try {
    await storage.authenticate();
    console.log("Connection has been established successfully.");
    await storage.sync();
    console.log("The database has been synced.");
  } catch (error) {
    console.log("Unable to connect to or sync the database:", error);
  }
};

initDatabase();

/**
 * Fire up the server for this express app
 */
const server = createServer(expressApp);
server.listen(port, () => console.log(`HTTP Server listening on port ${port}`));
