const authServices = require("../services/auth.service")


exports.loginUser = async (req, res, next) => {
    try{
        const {email, password } = req.body
        const userWithToken = await authServices.loginUser(email, password)
        return res.status(200).json({success: true, data: userWithToken})
    }catch(err){
        next(err)
    }
}