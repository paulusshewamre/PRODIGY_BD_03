const express = require("express")
const router = express.Router()
const { createUser, getAllUsers, getUser, updateUser, deleteUser } = require("./../controllers/users.controller")
  

// add user to data
router.post("/", createUser)

// get all users from data
router.get("/", getAllUsers)

//get a user by id from data
router.get("/:id", getUser)

// update a user from data
router.patch("/:id", updateUser)

//delete a user from data
router.delete("/:id", deleteUser)  


module.exports = router