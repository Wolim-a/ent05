import { useParams, Link } from 'react-router-dom'
import { itens } from '../assets/data.js'

function Detalhes() {
    const { id } = useParams()
    const item = itens.find((i) => i.id === Number(id))

    if (!item) {
        return (
            <div>
                <p>Item não encontrado (ID: {id})</p>
                <Link to="/listagem" className="text-blue-600 underline">Voltar</Link>
            </div>
        )
    }
    return (
        <div>
            <h2 className="text-3xl font-bold mb-2">{item.nome}</h2>
            <p className="mb-2">ID capturado da URL: {id}</p>
            <p className="mb-4">{item.descricao}</p>
            <Link to="/listagem" className="text-blue-600 underline">Voltar para a listagem</Link>
        </div>
    )
}

export default Detalhes