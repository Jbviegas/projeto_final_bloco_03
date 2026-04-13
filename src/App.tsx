import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"
import Home from "./pages/Home"
import Produtos from "./pages/Produtos"
import FormCategoria from "./components/categoria/formcategoria/FormCategoria"
import ListaCategorias from "./components/categoria/listacategoria/ListaCategoria"
import DeletarCategoria from "./components/categoria/deletarcategoria/DeletarCategoria"







function App() {

  return (
    <>

      <BrowserRouter>
        <Navbar />
        <div className="min-h-[80vh]">
          <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/categorias" element={<ListaCategorias />} />
            <Route path="/cadastrarcategoria" element={<FormCategoria />} />
            	<Route path="/editarcategoria/:id" element={<FormCategoria />} />
							<Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />

          </Routes>
        </div>
        <Produtos />
        <Footer />
      </BrowserRouter>

    </>
  )
}

export default App
