import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home'
import Listagem from './components/Listagem'
import Detalhes from './components/Detalhes'

function App() {
  return (
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="listagem" element={<Listagem />} />
          <Route path="item/:id" element={<Detalhes />} />
        </Route>
      </Routes>
  )
}

export default App