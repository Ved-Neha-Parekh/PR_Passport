import express from "express";
import dotenv from "./configs/dotenv.js";
import router from "./routers/index.js";
import db from "./configs/db.js";
import cookieParser from "cookie-parser";
import passport from "passport";
import session from "express-session";
import "./middlewares/passport.js";

const app = express();
const port = dotenv.PORT || 8081;

app.use(cookieParser());
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use("/uploads",express.static("uploads"));
app.use(express.urlencoded({extended : true}));

app.use(session({
    secret:"user",
    resave:false,
    saveUninitialized:false,
    cookie: {
        maxAge: 1000 * 60 * 60
    }
}));

app.use(passport.initialize());

app.use(passport.session());

app.use("/",router);

app.listen(port,(err)=>{
    if (!err) {
        console.log(`Server start on http://localhost:${port}`);
    }
});