const jwt = require("jsonwebtoken")

function authMiddleware(req, res, next){
    try{
        const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            const error = new Error("Token not provided!")
            error.status = 401
            throw error
        }
        const token = authHeader.split(' ')[1]
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decode
        console.log(req.user.id)
        next()
    }catch(err){
        err.status = err.status || 401
        next(err)
    }
}

module.exports = { authMiddleware }