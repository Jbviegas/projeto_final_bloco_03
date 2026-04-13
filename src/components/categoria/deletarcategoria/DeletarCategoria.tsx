import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ClipLoader } from 'react-spinners'
import type Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../services/Service'


function DeletarCategoria() {
    // Objeto responsável por redirecionar o usuário para uma outra rota
    const navigate = useNavigate()

    // Estado para controlar o Loader (animação de carregamento)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    // Estado que irá receber os dados do tema que será persistido no Backend
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)


    // Acessar o parâmetro id da rota de edição do tema
    const { id } = useParams<{ id: string }>()

    // Função para buscar um tema pelo id no backend
    // que será atualizado no form
    async function buscarCategoriaPorId() {
        try {
            setIsLoading(true)

            await buscar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            if (error.toString().includes('401')) {

            }
        } finally {
            setIsLoading(false)
        }
    }


    // Cria um useEffect para monitorar o id (rota)
    useEffect(() => {
        if (id !== undefined) {
            buscarCategoriaPorId()
        }
    }, [id])

    function retornar() {
        navigate('/categorias')
    }

    async function deletarCategoria() {
        setIsLoading(true)

        try {
            await deletar(`/categorias/${id}`)

            alert('Categoria deletada com sucesso!')
        } catch (error: any) {
            if (error.toString().includes('401')) {
                alert('Sua sessão expirou, faça login novamente!')
                navigate('/home')
            }
        }

        setIsLoading(false)
        retornar()
    }

    return (
        <div className="container w-1/3 mx-auto">
            <h1 className="text-4xl text-center my-4">Deletar Categoria</h1>
            <p className="text-center font-semibold mb-4">
                Você tem certeza de que deseja apagar a categoria a
                seguir?
            </p>
            <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
                <header className="py-2 px-6 bg-indigo-800 text-white font-bold text-2xl">
                    Categoria
                </header>
                <p className="p-8 text-3xl bg-slate-200 h-full">
                    {categoria.nome}
                </p>
                <div className="flex">
                    <button
                        className='w-full text-slate-100 bg-indigo-800 
                        flex items-center justify-center py-2 cursor-pointer'
                        onClick={retornar}
                    >
                        Não
                    </button>
                    <button
                        className='text-slate-100 bg-red-500 w-full 
                    flex items-center justify-center cursor-pointer'
                        onClick={deletarCategoria}
                    >
                        {isLoading ? (
                            <ClipLoader
                                color="#ffffff"
                                size={24}
                            />
                        ) : (
                            <span>Sim</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
export default DeletarCategoria