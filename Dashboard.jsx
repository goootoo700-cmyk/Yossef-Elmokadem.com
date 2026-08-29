import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { BookOpen, Calendar, Clock, MapPin, User, Phone, PhoneCall, LogOut } from 'lucide-react'

function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-dark py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          مرحباً، {user?.name} ??
        </h1>

        {/* User Info Card */}
        <div className="card mb-8 animate-slide-up">
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <User className="w-6 h-6 text-primary ml-2" />
            بياناتك الشخصية
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 rtl:space-x-reverse bg-dark p-4 rounded-lg">
              <User className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-400">الاسم</p>
                <p className="font-semibold">{user?.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse bg-dark p-4 rounded-lg">
              <Phone className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-400">رقم الهاتف</p>
                <p className="font-semibold">{user?.phone}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse bg-dark p-4 rounded-lg">
              <PhoneCall className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-400">رقم ولي الأمر</p>
                <p className="font-semibold">{user?.parentPhone}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse bg-dark p-4 rounded-lg">
              <User className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-400">اسم المستخدم</p>
                <p className="font-semibold font-mono">{user?.username}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="card mb-8 animate-slide-up">
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <Calendar className="w-6 h-6 text-primary ml-2" />
            مواعيد الحصص
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-dark p-6 rounded-lg text-center">
              <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-bold">الجمعة</h3>
              <p className="text-gray-400">الساعة 2:30 مساءً</p>
            </div>
            <div className="bg-dark p-6 rounded-lg text-center">
              <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-bold">الاثنين</h3>
              <p className="text-gray-400">الساعة 7:00 مساءً</p>
            </div>
          </div>
          <div className="mt-4 bg-dark p-4 rounded-lg text-center">
            <MapPin className="w-5 h-5 text-primary inline-block ml-2" />
            <span className="text-gray-300">سنتر العرابي</span>
          </div>
        </div>

        {/* Curriculum Access */}
        <div className="card text-center animate-slide-up">
          <BookOpen className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-4">المنهج الدراسي</h2>
          <p className="text-gray-400 mb-6">
            اطلع على المنهج الكامل للصف الأول الثانوي
          </p>
          <Link to="/curriculum" className="btn-primary inline-block">
            عرض المنهج
          </Link>
        </div>

        {/* Logout Button */}
        <div className="text-center mt-8">
          <button
            onClick={logout}
            className="text-red-500 hover:text-red-400 transition-colors flex items-center justify-center mx-auto"
          >
            <LogOut className="w-5 h-5 ml-2" />
            تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard