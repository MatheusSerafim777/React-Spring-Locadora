import { NavLink } from 'react-router-dom'


export function Header() {
  return (
    <header className="w-full bg-gray-950/95 backdrop-blur border-b border-gray-800 shadow-sm">
      <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold tracking-wide text-white drop-shadow">
          Locadora
        </h1>

        <nav className="flex gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              [
                'px-3 py-2 rounded-md text-sm transition-colors font-medium',
                'text-gray-300 hover:text-white hover:bg-gray-800/70',
                isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
              ]
                .filter(Boolean)
                .join(' ')
            }
          >
            Atores
          </NavLink>
          <NavLink
            to="/diretor"
            className={({ isActive }) =>
              [
                'px-3 py-2 rounded-md text-sm transition-colors font-medium',
                'text-gray-300 hover:text-white hover:bg-gray-800/70',
                isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
              ]
                .filter(Boolean)
                .join(' ')
            }
          >
            Diretores
          </NavLink>
            <NavLink
              to="/classe"
              className={({ isActive }) =>
                [
                  'px-3 py-2 rounded-md text-sm transition-colors font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              Classe
            </NavLink>
        </nav>
      </div>
    </header>
  )
}