import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { User, Phone, PhoneCall, UserPlus } from 'lucide-react'

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    parentPhone: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Validate
    if (!formData.name.trim()) {
      setError('الرجاء إدخال الاسم الكامل')
      setLoading(false)
      return
    }

    if (!/^01[0-9]{9}$/.test(formData.phone)) {
      setError('الرجاء إدخال رقم هاتف صحيح (مثال: 01xxxxxxxxx)')
      setLoading(false)
      return
    }

    if (!/^01[0-9]{9}$/.test(formData.parentPhone)) {
      setError('الرجاء إدخال رقم هاتف ولي الأمر بشكل صحيح')
      setLoading(false)
      return
    }

    try {
      const newUser = register(formData)
      setSuccess(newUser)
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark py-16 px-4">
      <div className="max-w-md mx-auto">
        <div className="card">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold">إنشاء حساب جديد</h1>
            <p className="text-gray-400 mt-2">سجل بياناتك للانضمام للمنصة</p>
          </div>

          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/20 border border-red-500 text-red-500 p-3 rounded-lg text-center">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">الاسم الكامل</label>
                <div className="relative">
                  <User className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field pr-10"
                    placeholder="مثال: أحمد محمد علي"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">رقم هاتف الطالب</label>
                <div className="relative">
                  <Phone className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field pr-10"
                    placeholder="01xxxxxxxxx"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">رقم هاتف ولي الأمر</label>
                <div className="relative">
                  <PhoneCall className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="parentPhone"
                    value={formData.parentPhone}
                    onChange={handleChange}
                    className="input-field pr-10"
                    placeholder="01xxxxxxxxx"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'جاري التسجيل...' : 'إنشاء الحساب'}
              </button>

              <p className="text-center text-gray-400">
                لديك حساب بالفعل؟{' '}
                <a href="/login" className="text-primary hover:underline">
                  تسجيل الدخول
                </a>
              </p>
            </form>
          ) : (
            <div className="text-center space-y-6 animate-slide-up">
              <div className="bg-green-500/20 border border-green-500 text-green-500 p-4 rounded-lg">
                تم التسجيل بنجاح!
              </div>
              
              <div className="bg-dark p-6 rounded-lg border border-gray-700">
                <h3 className="text-xl font-bold mb-4">بيانات الدخول الخاصة بك</h3>
                <div className="space-y-3 text-right">
                  <p className="flex justify-between items-center">
                    <span className="text-gray-400">اسم المستخدم:</span>
                    <span className="font-mono text-primary font-bold">{success.username}</span>
                  </p>
                  <p className="flex justify-between items-center">
                    <span className="text-gray-400">كلمة المرور:</span>
                    <span className="font-mono text-primary font-bold">{success.password}</span>
                  </p>
                </div>
                <p className="text-yellow-500 text-sm mt-4">
                  ⚠️ احفظ هذه البيانات جيداً، لن تظهر مرة أخرى!
                </p>
              </div>

              <button
                onClick={() => navigate('/login')}
                className="btn-primary w-full"
              >
                الذهاب لتسجيل الدخول
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Register