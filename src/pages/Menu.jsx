import { useNavigate } from "react-router-dom"

function Menu(){

const navigate = useNavigate()

return(

<div>

<h1>Menú</h1>

<button onClick={()=>navigate("/productos")}>
CRUD Productos
</button>

</div>

)

}

export default Menu