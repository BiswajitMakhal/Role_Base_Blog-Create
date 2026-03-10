const express = require("express");
const cors = require("cors");

const app = express();
const session = require("express-session");
const cookieParser = require("cookie-parser");

const dbConnection = require("./app/config/db");
dbConnection();
app.use(cors());

app.set("view engine", "ejs");
app.set("views", "views");

app.use(
  session({
    secret: "keyboardcat",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
    },
  }),
);

app.use(cookieParser());
app.use(express.static("public"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const authEJSRoute = require("./app/routes/authEJSRoute");
const blogRoute = require("./app/routes/blogRoute");
app.use(blogRoute);
app.use(authEJSRoute);

const port = 7005;
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
