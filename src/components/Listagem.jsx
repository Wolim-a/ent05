import { Link } from 'react-router-dom'
import { itens } from '../assets/data.js'

function Listagem() {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-4">Listagem</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {itens.map((item) => (
                    <div key={item.id} className="border rounded p-4 shadow">
                        <h3 className="text-xl font-bold">{item.nome}</h3>
                        <Link
                            to={`/item/${item.id}`}
                            className="text-blue-600 underline"
                        >
                            Ver detalhes
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Listagem