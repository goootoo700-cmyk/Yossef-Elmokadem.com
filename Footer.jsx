import React from 'react'
import { Code2 } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-dark-lighter border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white">منصة المهندس يوسف</span>
            </div>
            <p className="text-gray-400 text-sm">
              منصة تعليمية متخصصة في تعليم البرمجة لطلاب الصف الأول الثانوي
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-primary transition-colors">الرئيسية</a></li>
              <li><a href="/about" className="hover:text-primary transition-colors">عن المهندس</a></li>
              <li><a href="/register" className="hover:text-primary transition-colors">التسجيل</a></li>
              <li><a href="/login" className="hover:text-primary transition-colors">تسجيل الدخول</a></li>
            </ul>
          </div>

          {/* Schedule */}
          <div>
            <h3 className="text-white font-bold mb-4">مواعيد الحصص</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📅 الجمعة - 2:30 مساءً</li>
              <li>📅 الاثنين - 7:00 مساءً</li>
              <li>📍 سنتر العرابي</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            Designed & Developed by Abdulrahman Adel Elmoqadem
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer