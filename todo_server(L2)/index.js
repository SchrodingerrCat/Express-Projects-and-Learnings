const users = [
    {
        name : "Ishika",
        kidneys : [
            {isHealthy: true},
            {isHealthy: false}
        ]
    }
]

const express = require("express")
const app = express()
const PORT = 3000
const bodyParser = require("body-parser")

app.use(express.json())

app.get('/', (req,res)=> {
    let totalNumberOfKidneys = users[0].kidneys.length
    let numberOfHealthyKidneys = 0 ;
    for(let i = 0 ; i < totalNumberOfKidneys ; i++) {
        if(users[0].kidneys[i].isHealthy) numberOfHealthyKidneys++ ;
    }
    let numberOfUnHealthyKidneys = totalNumberOfKidneys - numberOfHealthyKidneys ;
    res.send({
        totalNumberOfKidneys,
        numberOfHealthyKidneys,
        numberOfUnHealthyKidneys
    })
})

app.post("/", (req,res)=>{
    const healthStatus = req.body.healthStatus
    users[0].kidneys.push({
       isHealthy: healthStatus
    })
    res.json({
        msg:"Done!"
    })
})

app.put("/", (req,res)=>{
    for(let i=0; i < users[0].kidneys.length ; i++) {
        if(users[0].kidneys[i].isHealthy) {
            users[0].kidneys[i].isHealthy = false ;
        }
    }
    res.json({
        msg : "Updated!"
    })
})

app.delete("/", (req,res) => {
    if(unHealthyKidneysPresent()){
        const newKidneys = [] ;
        for(let i = 0 ; i < users[0].kidneys.length ; i++) {
            newKidneys.push({
                isHealthy:true
            })
        }
        users[0].kidneys = newKidneys
        res.json({
            msg:"All Unhealthy Kidneys Deleted!"
        })
    }
    else{
        res.status(411).json({
            msg:"No Unhealthy Kidney Present!"
        })
    }
    
})

function unHealthyKidneysPresent() {
    for(let i = 0 ; i < users[0].kidneys.length ; i++) {
        if(users[0].kidneys[i].isHealthy == false) return true ;
    }
    return false ;
}

app.listen(PORT)

// const express = require('express') ;
// const path = require('path')
// const app = express()
// PORT = 3001

// app.use(express.static(path.join(__dirname, 'todo_server')));

// app.get('/todo', function(req,res){
//     res.sendFile(path.join(__dirname, 'index.html'));
// })

// app.listen(PORT)
