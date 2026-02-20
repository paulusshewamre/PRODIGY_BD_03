const userService = require("./../services/users.service")

exports.createUser = async (req, res, next) => {
    try{
        const user = await userService.createUser(req.body)
        return res.status(201).json({success:true, data: user})
    }catch(err){
        next(err)
    }
}


exports.getAllUsers = async (req, res, next) => {
    try{
        const users = await userService.getAllUsers()
        return res.json({success: true, data: users})
    }catch(err){
        next(err)
    }
}


exports.getUser = async (req, res, next) => {
    try{
        const { id }= req.params
        const user = await userService.getUser(id)
        res.json({success:true, data: user})
    }catch(err){
        next(err)
    }
}


exports.updateUser = async (req, res, next) => {
    try{
        const { id } = req.params
        const updatedUser = await userService.updateUser(id, req.body)
        return res.status(200).json({success:true, data:updatedUser})
    }catch(err){
        next(err)
    }
}


exports.deleteUser = async (req, res, next) => {
    try{
        const { id } = req.params
        await userService.deleteUser(id)
        res.status(204).send()
    }catch(err){
        next(err)
    }
}