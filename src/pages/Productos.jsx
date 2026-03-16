import { useState,useEffect } from "react"

function Productos(){

const [productos,setProductos] = useState([])
const [nombre,setNombre] = useState("")
const [precio,setPrecio] = useState("")

useEffect(()=>{
cargar()
},[])

const cargar = async ()=>{

const res = await fetch("http://localhost:3000/productos")
const data = await res.json()

setProductos(data)

}

const crear = async ()=>{

await fetch("http://localhost:3000/productos",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({nombre,precio})
})

cargar()

}

const eliminar = async(id)=>{

await fetch(`http://localhost:3000/productos/${id}`,{
method:"DELETE"
})

cargar()

}

return(

<div>

<h2>Productos</h2>

<input placeholder="nombre" onChange={(e)=>setNombre(e.target.value)} />

<input placeholder="precio" onChange={(e)=>setPrecio(e.target.value)} />

<button onClick={crear}>Agregar</button>

<ul>

{productos.map(p=>(

<li key={p.id}>
{p.nombre} - {p.precio}

<button onClick={()=>eliminar(p.id)}>
Eliminar
</button>

</li>

))}

</ul>

</div>

)

}

export default Productos