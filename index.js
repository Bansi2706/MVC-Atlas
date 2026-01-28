const express = require("express");
const { route } = require("./routes/route");
const { user } = require("./Models/UserSchema");
const cookie = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const { LocalAuth } = require("./middleware/LocalAuth");
const { db } = require("./config/db");
const { productRoute } = require("./routes/productRoute");

const port = 9000;

const app = express();

app.set("view engine", "ejs");
app.use(express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookie());
app.use(
  session({
    secret: "privateKey",
    resave: false,
    saveUninitialized: false,
  }),
);

LocalAuth(passport);
app.use(passport.initialize());
app.use(passport.session());
app.use(flash());

app.use("/", route);
app.use("/", productRoute);

app.listen(port, (err) => {
  if (err) {
    console.log("Server is not started...");
    return false;
  }
  console.log("Server started on port:", port);
  console.log(`http://localhost:${port}`);
});
