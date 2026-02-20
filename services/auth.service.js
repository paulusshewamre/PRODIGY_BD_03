const { pool } = require("./../config/db")
const { isValidEmail } = require("../utils/validators")
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")



async function loginUser(email, password) {
    if (email === undefined || password === undefined){
        const error = new Error("Email and password are required")
        error.status = 400
        throw error
    }

    if(!isValidEmail(email)){
        const error = new Error("Invalid email format")
        error.status = 400
        throw error
    }

    if(password.length <= 4){
        const error = new Error("Password must be atleast 5 characters")
        error.status = 400
        throw error
    }

    const query = `
        SELECT * from users 
        WHERE email=$1
    `
    const { rows } = await pool.query(query, [email])
    if(rows.length === 0){
        const error = new Error("User doesn't exist")
        error.status = 404
        throw error
    }

    const validPassword = await bcrypt.compare(password, rows[0].password)
    if(!validPassword){
        const error = new Error("Invalid credentials")
        error.status = 401
        throw error
    }

    const token = jwt.sign(
        {id: rows[0].id, email: rows[0].email},
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXPIRES_IN }
    )

    const {password: _, ...safeUser} = rows[0]

    return { ...safeUser, token }

}


module.exports = { loginUser }