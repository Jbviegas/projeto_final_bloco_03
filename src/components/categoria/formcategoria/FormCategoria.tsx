import { useState, useEffect, type ChangeEvent, type SyntheticEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";

function FormCategoria() {

    // Objeto responsável por redirecionar o usuário para uma outra rota
    const navigate = useNavigate();

    // Estado que irá receber os dados do tema que será persistido no Backend
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

    // Estado para controlar o Loader (animação de carregamento)
    const [isLoading, setIsLoading] = useState<boolean>(false);


    // Acessar o parâmetro id da rota de edição do tema
    const { id } = useParams<{ id: string }>();

    // Função para buscar um tema pelo id no backend
    // que será atualizado no form
    async function buscarCategoriaPorId() {
        try {

            setIsLoading(true);

            await buscar(`/categorias/${id}`, setCategoria);

        } catch (error: any) {
            if (error.toString().includes('401')) {
                alert('Sua sessão expirou, faça login novamente!');
                navigate('/home');
            }
        } finally {
            setIsLoading(false);
        }
    }


    // Cria um useEffect para monitorar o id (rota)
    useEffect(() => {
        if (id !== undefined) {
            buscarCategoriaPorId();
        }
    }, [id])

    // Função de atualização do estado categoria
    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })
    }

    async function gerarNovaCategoria(e: SyntheticEvent<HTMLFormElement>) {

        e.preventDefault();

        setIsLoading(true);

        if (id !== undefined) {

            // Atualização
            try {

                await atualizar('/categorias', categoria, setCategoria);

                alert('Categoria atualizada com sucesso!')

            } catch (error: any) {

                if (error.toString().includes('401')) {
                    alert('Sua sessão expirou, faça login novamente!');
                    navigate('/home');
                } else {
                    alert('Erro ao Atualizar a Categoria!');
                }
            }

        } else {

            // Cadastro
            try {

                await cadastrar('/categorias', categoria, setCategoria,);

                alert('Categoria cadastrada com sucesso!')

            } catch (error: any) {
                if (error.toString().includes('401')) {
                    alert('Sua sessão expirou, faça login novamente!');
                    navigate('/login');
                } else {
                    alert('Erro ao Cadastrar a Categoria!');
                }
            }

        }

        setIsLoading(false);
        retornar();
    }

    function retornar() {
        navigate('/categorias');
    }

    console.log(JSON.stringify(categoria));

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">
            <h1 className="text-4xl text-center my-8">
                {id === undefined ? "Cadastrar" : "Editar"} Categoria
            </h1>

            <form className="w-1/2 flex flex-col gap-4"
                onSubmit={gerarNovaCategoria}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="nome">Nome da Categoria</label>
                    <input
                        type="text"
                        placeholder="Digite o nome da categoria"
                        name='nome'
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.nome}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                    />
                </div>
                <button
                    className="rounded text-slate-100 bg-indigo-700 
                               hover:bg-indigo-900 w-1/2 py-2 mx-auto flex justify-center cursor-pointer"
                    type="submit">

                    {
                        isLoading ?

                            <ClipLoader
                                color="#ffffff"
                                size={24}
                            />

                            :

                            <span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>

                    }

                </button>
            </form>
        </div>
    );
}

export default FormCategoria;