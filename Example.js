const mongoose = require("mongoose");
const express = require("express");

const app = express();

app.use(express.json())

// data base url link
const DB_URL = "mongodb://localhost:27017/user"
// connect with mongo server 
mongoose.connect(DB_URL)
    .then(() => { console.log("user databse Connected !  ") })
    .catch((err) => { console.error(err) });

// THIS IS FOR SAFTY REASON BCOZ WE DON'T WANT TO WRITE CODE OF EACH FIELD....
const UserSchema = mongoose.Schema({
    name: String,
    pass: Number,
    email : String,
    isEmailVarified : Boolean
});


const User = mongoose.model("User", UserSchema);

app.post('/api/login' , async(res , res)=>{
    const data = await User.find({
        email : req.body.email , 
        pass : req.body.pass
    })
    if(data.length > 0){
        const token  = await jwt.sign()
    }
})
app.post("/api/user", async (req, res) => {
    try {
        const userCreated = new User(req.body);
        const UserSaved = await userCreated.save()
        // res.status(200).json(UserSaved);
        res.send(UserSaved);
    }
    catch {
        res.status(500).json({ massage: "server error" })
    }
})

app.get('/api/user/:un/:pw', async (req, res) => {
    try {
        // not valid this bcoz its slow id and pass in url....

        // if(req.params.un == 'devanshu' && req.params.pw == 'parmar'){
        //     const getAllUser = await User.find(req.params)
        //     res.status(201).json(getAllUser)
        // }
        const getAllUser = await User.find(req.params)
        res.status(201).json(getAllUser)
    }
    catch {
        res.status(500).json({ massage: "server error" })
    }
})


app.put('/api/user/:id', async (req, res) => {
    try {
        const updateUser = await User.findByIdAndUpdate(req.params.id, req.body)
        res.status(200).json(updateUser)
    }
    catch {
        res.status(500).json({ massage: "server error" })
    }
})

app.get('/api/user/:id', async (req, res) => {
    try {
        const getOneUser = await User.findById(req.params.id);
        res.status(201).json(getOneUser)
    }
    catch {
        res.status(500).json({ massage: "server error" })
    }
})

app.delete('/api/user/:id', async (req, res) => {
    try {

        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) return res.status(404).send("product not found")
        res.status(201).json({ massage: "deleted Successfully" })
    }
    catch {
        res.status(500).json({ massage: "server error" })
    }
})

app.listen(3000, () => {
    console.log("server has started at 3000")
})