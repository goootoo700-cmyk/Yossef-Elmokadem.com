import React, { useState } from 'react'
import { ChevronDown, BookOpen, Code2, Terminal, Database, Globe } from 'lucide-react'

const curriculumData = [
  {
    id: 1,
    title: 'أساسيات البرمجة',
    icon: Code2,
    lessons: [
      'مقدمة في البرمجة والخوارزميات',
      'المتغيرات وأنواع البيانات',
      'الجمل الشرطية',
      'الحلقات التكرارية',
      'الدوال والمصفوفات'
    ]
  },
  {
    id: 2,
    title: 'تطوير الويب',
    icon: Globe,
    lessons: [
      'HTML - بناء هيكل الصفحة',
      'CSS - تنسيق وتصميم الصفحات',
      'JavaScript - البرمجة التفاعلية',
      'مشاريع تطبيقية'
    ]
  },
  {
    id: 3,
    title: 'قواعد البيانات',
    icon: Database,
    lessons: [
      'مفاهيم قواعد البيانات',
      'جداول البيانات',
      'الاستعلامات الأساسية'
    ]
  },
  {
    id: 4,
    title: 'مشاريع عملية',
    icon: Terminal,
    lessons: [
      'مشروع موقع شخصي',
      'مشروع تطبيق ويب',
      'مشروع نهائي متكامل'
    ]
  }
]

function Curriculum() {
  const [expandedId, setExpandedId] = useState(null)

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="min-h-screen bg-dark py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <BookOpen className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold">منهج الصف الأول الثانوي</h1>
          <p className="text-gray-400 mt-2">
            منهج شامل في البرمجة - عام وأزهري
          </p>
        </div>

        <div className="space-y-4">
          {curriculumData.map((section) => {
            const Icon = section.icon
            return (
              <div key={section.id} className="card">
                <button
                  onClick={() => toggleExpand(section.id)}
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <Icon className="w-8 h-8 text-primary" />
                    <h2 className="text-xl font-bold">{section.title}</h2>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-gray-400 transition-transform ${
                      expandedId === section.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedId === section.id && (
                  <div className="mt-4 space-y-2 animate-fade-in">
                    {section.lessons.map((lesson, index) => (
                      <div
                        key={index}
                        className="bg-dark p-4 rounded-lg flex items-center space-x-3 rtl:space-x-reverse hover:border-primary/30 border border-transparent transition-colors"
                      >
                        <span className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary text-sm font-bold">
                          {index + 1}
                        </span>
                        <span className="text-gray-300">{lesson}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Curriculum