import express from "express"

var app = express()
app.use(express.json())

var users  = []

app.get("/", (req,res) => {
    res.send({
        status:"true",
        message:"Hello World"
    })
})

// Add Users

app.post("/Add-user",(req,res) => {
    
    var body = req.body

    users.push(body)

    res.json({
        status:"True",
        message:"Added User"
    })

    console.log(users)

})

// Get All users

app.get("/All-Users" , (req,res) => {

    res.json({
        status:"True",
        message:"Added All users",
        data: users
    })
})

// Get Single User

app.get("/User/:Username" , (req,res) => {

    var {Username} = req.params

    var Finduser = users.find((user) => {
        if(user.Username == Username){
            return user
        }
    })
    
    res.json({
        status:"True",
        message:"Find User Succesfully",
        data: Finduser
    })

})

// Update User

app.put("/User/:Username",(req,res) => {

    var {Username} = req.params
    var body = req.body

    users = users.map((user) => {
        if(user.Username == Username){
            user = body
        }

        return user
    })

    res.json({
        status:"True",
        message:"Updated User Succesfully",
        data: users
    })

})

// Delete User

app.delete("/User/:Username" , (req,res) => {

    var {Username} = req.params

    users = users.filter((user) => {
       return user.Username !== Username
    })

    res.json({
        status:"True",
        message:"Deleted User Succesfully",
        data: users
    })


})

app.listen(5500, () => {
    console.log("Server is listening on Port 5500");
})

