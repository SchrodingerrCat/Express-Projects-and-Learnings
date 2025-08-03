// --------------------------------------------------------------------------------------------

//Logic 1

// const express = require("express")
// const app = express()
// const PORT = 3001

// app.get('/health-checkup',function(req,res){
//     const username = req.headers.username
//     const password = req.headers.password
//     const kidney = req.query.kidney

//     if(username!=="Ishika" || password!=="pass") {
//         res.status(400).json({msg: "Bad Input"})
//         return
//     }

//     if(kidney!=1 && kidney!=2 ) {
//         res.status(400).json({msg: "Bad Input"})
//         return
//     }

//     res.status(200).json({
//         msg : "Input is good!"
//     })

// })

// app.listen(PORT)

// --------------------------------------------------------------------------------------------

// Logic 2 write middleware code of checkusername and checkkidneys middeleware functions

// const express = require("express") 
// const app = express()
// const PORT = 3000

// function checkusername(req, res, next){

//     const username = req.headers.username
//     const password = req.headers.password

//     if(username != "Ishika" && password != "Ishika") {
//         res.status(411).json({
//             msg : "Invalid input"
//         })
//         return
//     }
//     next()
// }

// function checkKidneys(req, res, next) {
//     const kidneys = req.query.kidneys

//     if(kidneys !=1 && kidneys !=2 ){
//         res.status(411).json({
//             msg: "Invalid Kidneys!"
//         })
//         return
//     }

//     next()

// }
 
// app.post('/health-checkup', checkusername, checkKidneys, function(req,res) {

//     res.json({
//         msg : "Your input is valid!"
//     })
// })

// app.listen(PORT)

// const express = require("express")

// --------------------------------------------------------------------------------------------

//Logic 3 : passing wrong bodies

// const express = require("express")
// const app = express()
// const PORT = 3001

// app.use(express.json())

// // { body params
// //     "kidneys" : [1,2]
// // }

// app.post('/health-checkup',function(req,res){
//     const kidneys = req.body.kidneys
//     const kidneyLength = kidneys.length
//     res.json({
//         msg : "You have" + kidneyLength + "kidneys"
//     })

// })

// //global catches
// app.use(function(err,req,res,next){
//     res.json({
//         msg: "Sorry something is up with ur server"
//     })
// })

// app.listen(PORT)

// --------------------------------------------------------------------------------------------

// logic 4 : using zod

// const express = require("express") 
// const app = express()
// const PORT = 3000
// const zod = require("zod")
// const schema = zod.object({
//     email:zod.string().email(),
//     password: zod.string().min(8),
//     country: zod.literal("IN").or(zod.literal("US")),
//     kidneys: zod.array(zod.number()) 
// })

// app.use(express.json())

// app.post('/health-checkup', function(req,res) {
//     const bodyParams = req.body
//     const response = schema.safeParse(bodyParams)
//     if(!response.success) {
//         res.status(411).json({
//             msg: "Input is invalid"
//         })
//     } else {
//         res.json({
//             response
//         })
//     }
    
// })

// app.listen(PORT)

// --------------------------------------------------------------------------------------------

// Logic 5  Spread Operator with middlewares

// const express = require("express") 
// const app = express() 
// const z = require("zod")

// z.string().email().endsWith("@google.com")

// const middlewares = [express.json(), userValidator, kidneyValidator]

// app.get('/', ...middlewares, function(req,res) {
//     console.log(next) 
//     res.json({
//         msg: "Done"
//     })
// })

// app.use(function(err,req,res,next) {
//     res.send({
//         msg: "internal error"
//     })
// })

// app.listen(PORT)

