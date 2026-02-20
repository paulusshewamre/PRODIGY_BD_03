const { isValidEmail } = require("./../utils/validators")
const {v4: uuidv4} = require("uuid")
const { pool } = require("./../config/db")
const bcrypt = require('bcrypt')


async function createUser(body){
    const {name, email, age, password} = body
    //validate required fields
    if (name === undefined || email === undefined || age === undefined || password === undefined){
        const error = new Error("name, email, age and password are required")
        error.status = 400
        throw error
    }

    //validate name
    if(typeof name !== 'string' || name.trim() === ""){
        const error = new Error("Name must be a non-empty string")
        error.status = 400
        throw error
    }

    //validate email
    if(!isValidEmail(email)){
        const error = new Error("Invalid email format")
        error.status = 400
        throw error
    }

    //validate age
    if(typeof age !== "number" || age <= 0){
        const error = new Error("Age must be a positive number")
        error.status = 400
        throw error
    }

    //validate password
    if(password !== undefined){
        if(password.length <= 4){
            const error = new Error("password must be at least 5 characters")
            error.status = 400
            throw error
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    
    const query = `
        INSERT into users(id, name, email, age, password)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, name, email, age
    `
    const id = uuidv4()
    const { rows } = await pool.query(query, [id, name, email, age, hashedPassword])
    return rows[0]
}


async function getAllUsers(){
    const {rows } = await pool.query("SELECT id, name, email, age FROM users")
    return rows
}

async function getUser(id) {
    const { rows } = await pool.query("SELECT id, name, email, age FROM users WHERE id=$1", [id])
    const user = rows[0]
    if(!user){
        const error = new Error("User not found")
        error.status = 404
        throw error
    }
    return user
}

async function updateUser(id, body) {
    const { rows: existingRows } = await pool.query("SELECT * FROM users WHERE id=$1", [id])
    const user = existingRows[0]
    if(!user){
        const error = new Error("User not found")
        error.status = 404
        throw error
    }

    const {name, email, age, password} = body
    
    if (name !== undefined ){
        if (typeof name != "string" || name.trim() === ""){
            const error = new Error("Invalid name")
            error.status = 400
            throw error
        }
    } 

    if (email !== undefined){
        if (!isValidEmail(email)){
            const error = new Error("Invalid email format")
            error.status = 400
            throw error
        }
    }

    if (age !== undefined){
        if(typeof age !== "number" || age <= 0){
            const error = new Error("Age must be a positive number")
            error.status = 400
            throw error
        }
    }

    //validate password
    if(password !== undefined){
        if(password.length <= 4){
            const error = new Error("password must be at least 5 characters")
            error.status = 400
            throw error
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const query =  `
        UPDATE users
        SET name=$1, email=$2, age=$3, password=$4
        WHERE id=$5
        RETURNING id, name, email, age
    `
    const updatedRows = await pool.query(query, [name ?? user.name,email ?? user.email, age ?? user.age, hashedPassword ?? user.password, id])
    return updatedRows.rows[0]
}


async function deleteUser(id) {
    const { rows } = await pool.query("SELECT * FROM users where id=$1", [id])
    const user = rows[0]
    if(!user){
        const error = new Error("User not found")
        error.status = 404
        throw error
    }
    await pool.query("DELETE FROM users WHERE id=$1", [id])
}

module.exports = { createUser, getAllUsers, getUser, updateUser, deleteUser }