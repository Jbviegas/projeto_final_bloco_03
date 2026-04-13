import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import { SyncLoader } from "react-spinners";
import CardCategoria from "../cardcategoria/CardCategoria";

function ListaCategorias() {

    // Objeto responsável por redirecionar o usuário para uma outra rota
    const navigate = useNavigate();

    // Estado para controlar o Loader (animação de carregamento)
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Estado que irá receber todos os categorias persistidos no Backend
    const [categorias, setCategorias] = useState<Categoria[]>([]);


    // Cria um useEffect para inicializar a função buscarCategorias
    useEffect( () => {
        buscarCategorias();
    }, [categorias.length])

    // Função para buscar todos os categorias no backend
    async function buscarCategorias(){
        try{

            setIsLoading(true);

            await buscar('/categorias', setCategorias);

        }catch(error: any){
            if(error.toString().includes('401')){
                alert('Sua sessão expirou, faça login novamente!');
                navigate('/home');
            }
        } finally{
            setIsLoading(false);
        }
    }

    return (
        <>
            {
                isLoading && (
                    <div className="flex justify-center w-full my-8">
                        <SyncLoader
                            color="#312e81"
                            size={32}
                        />
                    </div>
                )
            }
            
            <div className="flex justify-center w-full px-4 my-4">
                <div className="container flex flex-col">

                    {
                       (!isLoading && categorias.length === 0) &&(
                            <span className="text-3xl text-center my-8">
                                Nenhuma Categoria foi encontrada!
                            </span>
                       )
                    }

                    <div className="grid grid-cols-1 md:grid-cols-2 
                                    lg:grid-cols-3 gap-8">
                        {
                            categorias.map( (categoria) => (
                                <CardCategoria key={categoria.id} categoria={categoria}/>
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    )
}
export default ListaCategorias;