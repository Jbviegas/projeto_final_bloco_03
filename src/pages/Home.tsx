import home from "../assets/img/home.png";

function Home() {
    return (
        <>
            <div className="bg-cyan-100 flex justify-center">
                <div className='container grid grid-cols-1 md:grid-cols-2 text-white'>

                    <div className="flex justify-center pb-4 md:pb-0 order-first md:order-last">
                        <img
                            src={home} alt="Home"
                            className='w-1/2 md:w-2/3'
                        />

                
                    </div>

                    <div className="flex flex-col gap-4 items-center justify-center py-4 text-center md:text-left order-last md:order-first">
                        <h2 className='text-3xl md:text-5xl font-bold  text-black '>
                            Seja Bem Vindo!
                        </h2>
                        <p className='text-base md:text-xl text-black font-semibold'>
                            Aqui você encontra Medicamentos e Cosméticos!
                        </p>

                        <div className="flex justify-around gap-4 bg-indigo-900 px-4 py-2 rounded cursor-pointer">
                            <div className='rounded text-white 
                                '>
                                Cadastrar Produto
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Home