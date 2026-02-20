const { pool } = require("./config/db")


async function testConnection(){
    try{
        const res = await pool.query("SELECT NOW()")
        console.log("Database connected succesfully", res.rows[0].now)
        await pool.end()
    }catch(err){
        console.log("Database connection Failed", err.message)
    }
}


testConnection()