const {Router} = require("express");
const { create, Home, update, remove, index, signup, getLogin, profile, Logout} = require("../Controllers/controller");
const { valid, newAuth } = require("../Middleware/userMiddleware");
const passport = require("passport");

const route = Router();

route.post("/create",valid,create)
route.patch("/update/:id", update)
route.delete("/delete/:id", remove)
route.get("/user",Home)

route.get("/signup", signup)
route.get("/login", getLogin)
route.post("/login", passport.authenticate("local",
    {failureRedirect:"/login",
    failureFlash: "WRONG CREDENTIALS",
     successRedirect:"/"
    })
   );

route.get("/profile", newAuth,profile)
route.get("/logout",Logout )


module.exports = {route};