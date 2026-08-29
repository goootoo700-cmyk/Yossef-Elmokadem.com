import React from 'react'
import { Link } from 'react-router-dom'
import { Code2, Users, Award, Calendar, MapPin, Clock } from 'lucide-react'

function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dark to-dark-lighter py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            تعلم <span className="text-primary">البرمجة</span> باحترافية
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            منصة تعليمية متخصصة لطلاب الصف الأول الثانوي
          </p>
          <p className="text-lg text-gray-400 mb-8">
            مع المهندس يوسف المقدم - خريج كلية حاسبات ومعلومات بتقدير امتياز
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary">
              ابدأ رحلتك الآن
            </Link>
            <Link to="/about" className="border border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-all duration-300">
              تعرف على المهندس
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">لماذا تختار منصتنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center hover:transform hover:-translate-y-2">
              <Award className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">خبرة عالية</h3>
              <p className="text-gray-400">
                تدريس بواسطة مهندس خريج حاسبات ومعلومات بتقدير امتياز
              </p>
            </div>
            
            <div className="card text-center hover:transform hover:-translate-y-2">
              <Users className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">متابعة مستمرة</h3>
              <p className="text-gray-400">
                متابعة شخصية لكل طالب مع نظام متكامل للتقييم
              </p>
            </div>
            
            <div className="card text-center hover:transform hover:-translate-y-2">
              <Code2 className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">منهج متكامل</h3>
              <p className="text-gray-400">
                منهج شامل يغطي جميع أساسيات البرمجة للصف الأول الثانوي
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">مواعيد الحصص</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="card flex items-center space-x-4 rtl:space-x-reverse">
              <Clock className="w-12 h-12 text-primary" />
              <div>
                <h3 className="text-lg font-bold">الجمعة</h3>
                <p className="text-gray-400">الساعة 2:30 مساءً</p>
              </div>
            </div>
            
            <div className="card flex items-center space-x-4 rtl:space-x-reverse">
              <Calendar className="w-12 h-12 text-primary" />
              <div>
                <h3 className="text-lg font-bold">الاثنين</h3>
                <p className="text-gray-400">الساعة 7:00 مساءً</p>
              </div>
            </div>
            
            <div className="card flex items-center space-x-4 rtl:space-x-reverse md:col-span-2">
              <MapPin className="w-12 h-12 text-primary" />
              <div>
                <h3 className="text-lg font-bold">الموقع</h3>
                <p className="text-gray-400">سنتر العرباوي</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home