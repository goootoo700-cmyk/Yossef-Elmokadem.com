import React from 'react'
import { Award, GraduationCap, Users, Code2 } from 'lucide-react'

function About() {
  return (
    <div className="min-h-screen bg-dark py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary animate-glow mx-auto">
              <img
                src="/images/engineer.jpg"
                alt="المهندس يوسف المقدم"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200'
                }}
              />
            </div>
          </div>
          <h1 className="text-3xl font-bold mt-6">المهندس يوسف المقدم</h1>
          <p className="text-primary text-lg mt-2">مدرس البرمجة</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="card text-center">
            <GraduationCap className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">المؤهل العلمي</h3>
            <p className="text-gray-400">
              خريج كلية حاسبات ومعلومات
              <br />
              بتقدير امتياز
            </p>
          </div>

          <div className="card text-center">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">الخبرة</h3>
            <p className="text-gray-400">
              خبرة واسعة في تدريس البرمجة
              <br />
              لطلاب المرحلة الثانوية
            </p>
          </div>

          <div className="card text-center">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">أسلوب التدريس</h3>
            <p className="text-gray-400">
              أسلوب مبسط وعملي
              <br />
              مع تطبيقات مباشرة
            </p>
          </div>

          <div className="card text-center">
            <Code2 className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">التخصص</h3>
            <p className="text-gray-400">
              متخصص في تعليم أساسيات البرمجة
              <br />
              وتطوير الويب
            </p>
          </div>
        </div>

        <div className="card text-center">
          <h2 className="text-2xl font-bold mb-4">نبذة عن المهندس</h2>
          <p className="text-gray-300 leading-relaxed">
            المهندس يوسف المقدم، خريج كلية حاسبات ومعلومات بتقدير امتياز،
            متخصص في تعليم البرمجة لطلاب الصف الأول الثانوي. يتميز بأسلوب
            تدريس مبسط وعملي يجمع بين الشرح النظري والتطبيق العملي، مما
            يساعد الطلاب على فهم أساسيات البرمجة بسهولة وإتقان.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About