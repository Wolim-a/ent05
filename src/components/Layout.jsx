import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
    function classeLink({ isActive }) {
        if (isActive) {
            return 'px-3 py-1 rounded bg-white text-blue-600 font-bold'
        }
        return 'px-3 py-1 rounded text-white hover:bg-blue-500'
    }

    return (
        <div className="min-h-screen flex flex-col">
            <nav className="fixed top-0 left-0 w-full bg-blue-600 p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                <h1 className="text-white text-xl font-bold">Meu App</h1>
                <div className="flex gap-2">
                    <NavLink to="/" end className={classeLink}>Home</NavLink>
                    <NavLink to="/listagem" className={classeLink}>Listagem</NavLink>
                </div>
            </nav>

            <main className="flex-1 p-4 pt-28 sm:pt-20">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout