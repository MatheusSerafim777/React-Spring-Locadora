import { NavLink } from 'react-router-dom'

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-950/95 backdrop-blur border-r border-gray-800 shadow-lg">
      <div className="flex flex-col h-full">
        {/* Logo/Título */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold tracking-wide text-white drop-shadow">
            Locadora
          </h1>
        </div>

        {/* Navegação */}
        <nav className="flex-1 p-4">
          <div className="flex flex-col gap-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              📽️ Atores
            </NavLink>
            <NavLink
              to="/diretor"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              🎬 Diretores
            </NavLink>
            <NavLink
              to="/classe"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              🎞️ Classe
            </NavLink>
            <NavLink
              to="/titulo"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              🎥 Títulos
            </NavLink>
            <NavLink
              to="/item"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              📀 Itens
            </NavLink>
            <NavLink
              to="/socio"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              👤 Sócios
            </NavLink>
            <NavLink
              to="/dependente"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              👥 Dependentes
            </NavLink>
            <NavLink
              to="/locacao"
              className={({ isActive }) =>
                [
                  'px-4 py-3 rounded-lg text-sm transition-all font-medium',
                  'text-gray-300 hover:text-white hover:bg-gray-800/70',
                  isActive && 'bg-gray-800 text-white font-semibold ring-1 ring-gray-700'
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              📋 Locações
            </NavLink>
          </div>
        </nav>

        {/* Footer (opcional) */}
        <div className="p-4 border-t border-gray-800">
          <p className="text-xs text-gray-500 text-center">
            © 2025 Locadora
          </p>
        </div>
      </div>
    </aside>
  )
}