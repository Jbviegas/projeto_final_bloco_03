import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria';
import deleteIcon from '../../../assets/img/delete-icon.png';
import edit from '../../../assets/img/edit.png';



interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className='border flex flex-col rounded-2xl overflow-hidden justify-between'>
            <header className='py-2 px-6 bg-indigo-800 text-white font-bold text-2xl'>
                Categoria
            </header>
            <p className='p-8 text-3xl bg-slate-200 h-full'>{categoria.nome}</p>

            <div className="flex">
                <Link to={`/editarcategoria/${categoria.id}`}
                    className='w-full text-slate-100 bg-indigo-800 
                        flex items-center justify-center py-2'>
                    <button className='cursor-pointer'><img src={edit} alt="Editar" className="w-5 inline-block mr-2" /></button>
                </Link>

                <Link to={`/deletarcategoria/${categoria.id}`}
                    className='text-slate-100 bg-cyan-500 w-full 
                    flex items-center justify-center'>
                    <button className='cursor-pointer'><img src={deleteIcon} alt="Lixeira" className="w-5 inline-block mr-2" /></button>
                </Link>
            </div>

        </div>
    )
}

export default CardCategoria