import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"
import Home from "./pages/Home"
import Produtos from "./pages/Produtos"
import Categorias from "./pages/Categorias"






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
            <Route path="/categorias" element={<Categorias />} />
          
          

          </Routes>
        </div>
        <Produtos />
        <Footer />
      </BrowserRouter>

    </>
  )
}

export default App
