const { user } = require("../Models/UserSchema")

const create = async (req,res)=>{

    let data = req.body;
    let result =  await user.create(data);
    res.cookie("logged",result.id).send(result);
    
}

const Home = async(req,res)=>{
    let data = await user.find()
    res.send(data);
}

const update = async (req,res)=>{
    let {id} = req.params;
    let data = req.body; 

    await user.findByIdAndUpdate(id,data)
    res.send("Updated Successfully")
}

const remove = async(req,res) => 
{
    let {id} = req.params;
    await user.findByIdAndDelete(id);
    res.send("Data Deleted Succesfully...")
}

const index = (req, res) => {
    console.log("LOGGED USER:", req.user); // debug
    res.render("index", { user: req.user });
};

const signup = (req,res) => {
    res.render("signup")
}

const getLogin = (req,res)=>{
    res.render("login")
}

const profile = (req,res)=>{
    res.send(req.user)
}

const Logout = (req,res)=>{
    req.logout((err) => {
    if (err) return next(err);
    res.redirect("/login");
});

}

module.exports = {
        create
        , Home
        ,update
        ,remove
        ,signup
        ,index,
        profile,
        Logout,
        getLogin}