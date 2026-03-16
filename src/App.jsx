import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Menu from "./pages/Menu"
import Productos from "./pages/Productos"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/menu" element={<Menu />} />

        <Route path="/productos" element={<Productos />} />

      </Routes>

    </BrowserRouter>

  )

}

export default App