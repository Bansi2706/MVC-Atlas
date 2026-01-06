const valid = (req,res,next) =>{
   let {name, email, password} =  req.body;

   if(name && email && password)
   {
        return next();
   }
   else{
    res
    .status(400)
    .send("Not a Valid Data.")
   }
}

// const isAuth = (req,res,next) =>{
   
//    let {logged} = req.cookies;

//    if(logged)
//    {
//       next();
//    }else{
//       res.redirect("/signup")
//    }
// }

const newAuth = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect("/login");
};


module.exports = {valid, newAuth}