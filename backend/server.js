const express = require("express")
const cors = require("cors")
const { Pool } = require("pg")

const app = express()

app.use(cors())
app.use(express.json())
const pool = new Pool({
user: "postgres",
host: "localhost",
database: "crudreact",
password: "1234",
port: 5432
})

app.post("/login", async (req,res)=>{

const {usuario,password} = req.body

const result = await pool.query(
"SELECT * FROM usuarios WHERE usuario=$1 AND password=$2",
[usuario,password]
)

if(result.rows.length>0){
res.json({login:true})
}else{
res.json({login:false})
}

})

app.get("/productos", async (req,res)=>{
const result = await pool.query("SELECT * FROM productos")
res.json(result.rows)
})

app.post("/productos", async (req,res)=>{
const {nombre,precio} = req.body

await pool.query(
"INSERT INTO productos(nombre,precio) VALUES ($1,$2)",
[nombre,precio]
)

res.json({mensaje:"Producto creado"})
})

app.delete("/productos/:id", async (req,res)=>{
const id = req.params.id

await pool.query(
"DELETE FROM productos WHERE id=$1",
[id]
)

res.json({mensaje:"Producto eliminado"})
})

app.listen(3000,()=>{
console.log("Servidor corriendo en puerto 3000")
})