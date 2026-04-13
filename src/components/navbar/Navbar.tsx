import logo from "../../assets/img/logo.png";
import account from "../../assets/img/account.png";
import shopping_cart from "../../assets/img/shopping_cart.png";
import { Link } from "react-router-dom"

function Navbar() {






    return (
        <>
            <div className='w-full flex justify-center py-4
            			   bg-indigo-900 text-white'>

                <div className="container flex justify-between text-lg mx-8">

                    <Link to="/home" className="text-2xl font-bold">
                        <img src={logo} alt="Logo" className="w-30 inline-block mr-2" />
                    </Link>

                    <div className='flex gap-4'>

                        <Link to='/produtos' className='hover:underline'>Produtos</Link>
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>



                        <Link to="/account" className="text-2xl font-bold">
                            <img src={account} alt="Account" className="w-8 inline-block mr-2" />
                        </Link>
                        <Link to="/cart" className="hover:underline">
                            <img src={shopping_cart} alt="Shopping Cart" className="w-8 inline-block mr-2" />
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar