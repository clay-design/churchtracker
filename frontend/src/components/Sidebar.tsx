import React from 'react'
import { Menu, BarChart3, Users, TrendingUp, Home } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLocation, Link } from 'react-router-dom'

export const Sidebar: React.FC<{ collapsed: boolean; onToggle: () => void }> = ({ collapsed, onToggle }) => {
  const location = useLocation()

  const navItems = [
    { label: 'Dashboard', path: '/', icon: Home },
    { label: 'Contributions', path: '/contributions', icon: TrendingUp },
    { label: 'Members', path: '/members', icon: Users },
    { label: 'Reports', path: '/reports', icon: BarChart3 }
  ]

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 280 }}
      className="h-screen bg-gradient-to-b from-[#081020] to-[#061018] text-white border-r border-white/6 flex flex-col fixed left-0 top-0"
    >
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        {!collapsed && <div className="text-lg font-bold">Church Tracker</div>}
        <button onClick={onToggle} className="p-2 rounded-md hover:bg-white/10 transition-colors">
          <Menu size={20} />
        </button>
      </div>
      
      <nav className="flex-1 p-3 space-y-2">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link key={item.path} to={item.path}>
              <motion.button
                whileHover={{ x: 4 }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-white/70 hover:bg-white/10'
                }`}
              >
                <Icon size={20} />
                {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
              </motion.button>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10 text-xs text-white/50">
        {!collapsed && <div>🇰🇪 Church Contribution</div>}
      </div>
    </motion.aside>
  )
}

export default Sidebar
