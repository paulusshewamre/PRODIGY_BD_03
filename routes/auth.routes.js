const express = require("express")
const router = express.Router()
const { loginUser } = require("../controllers/auth.controller")



router.get("/", (req, res) => {
    res.status(200).json({success: true, message: "auth page working"})
})

router.post("/login", loginUser)

module.exports = router
