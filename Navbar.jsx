import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Code2, Menu, X, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-dark-lighter border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-white">منصة المهندس يوسف</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
            <Link to="/" className="text-gray-300 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
              عن المهندس
            </Link>
            <Link to="/curriculum" className="text-gray-300 hover:text-white transition-colors">
              المنهج
            </Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                  لوحة التحكم
                </Link>
                <span className="text-primary font-semibold">
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 rtl:space-x-reverse text-red-500 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>خروج</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors">
                  تسجيل الدخول
                </Link>
                <Link
                  to="/register"
                  className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors"
                >
                  تسجيل جديد
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-lighter border-t border-gray-800">
          <div className="px-4 py-3 space-y-3">
            <Link to="/" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>
              الرئيسية
            </Link>
            <Link to="/about" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>
              عن المهندس
            </Link>
            <Link to="/curriculum" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>
              المنهج
            </Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>
                  لوحة التحكم
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    setIsOpen(false)
                  }}
                  className="block text-red-500 hover:text-red-400 py-2 w-full text-right"
                >
                  تسجيل الخروج
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>
                  تسجيل الدخول
                </Link>
                <Link to="/register" className="block bg-primary text-white px-4 py-2 rounded-lg text-center" onClick={() => setIsOpen(false)}>
                  تسجيل جديد
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar