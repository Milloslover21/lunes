import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login(){

const [usuario,setUsuario] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const login = async ()=>{

const res = await fetch("http://localhost:3000/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({usuario,password})
})

const data = await res.json()

if(data.login){
navigate("/menu")
}else{
alert("Datos incorrectos")
}

}

return(

<div>

<h2>Login</h2>

<input placeholder="usuario" onChange={(e)=>setUsuario(e.target.value)} />

<input type="password" placeholder="password" onChange={(e)=>setPassword(e.target.value)} />

<button onClick={login}>Entrar</button>

</div>

)

}

export default Login