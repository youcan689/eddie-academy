'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function TrialBooking() {
  const router = useRouter()
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    childAge: '8-9',
    courses: [] as string[],
    message: ''
  })

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const res = await fetch('/api/courses')
      const data = await res.json()
      setCourses(data)
    } catch (error) {
      console.error('載入課程失敗:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/trial-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        alert('預約成功！我們將盡快與您聯繫')
        router.push('/')
      } else {
        alert('預約失敗，請稍後再試')
      }
    } catch (error) {
      console.error('提交失敗:', error)
      alert('預約失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  const handleCourseToggle = (slug: string) => {
    setFormData(prev => ({
      ...prev,
      courses: prev.courses.includes(slug)
        ? prev.courses.filter(c => c !== slug)
        : [...prev.courses, slug]
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* 導航列 */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              Eddie Academy
            </Link>
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              <i className="fas fa-arrow-left mr-2"></i>
              返回首頁
            </Link>
          </div>
        </div>
      </nav>

      {/* 表單區塊 */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">預約免費試聽</h1>
          <p className="text-gray-600 mb-8">填寫以下資料，我們將盡快與您聯繫安排試聽時間</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 家長資訊 */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">家長資訊</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    家長姓名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="請輸入您的姓名"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    聯絡電話 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0912-345-678"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  電子郵件
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* 學生資訊 */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">學生資訊</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    學生姓名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.childName}
                    onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="請輸入學生姓名"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    年齡範圍 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="6-7">6-7歲</option>
                    <option value="8-9">8-9歲</option>
                    <option value="10-11">10-11歲</option>
                    <option value="12+">12歲以上</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 課程選擇 */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                感興趣的課程 <span className="text-sm text-gray-500">(可複選)</span>
              </h2>
              
              <div className="space-y-3">
                {courses.map((course) => (
                  <label key={course.id} className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:bg-blue-50 transition">
                    <input
                      type="checkbox"
                      checked={formData.courses.includes(course.slug)}
                      onChange={() => handleCourseToggle(course.slug)}
                      className="mt-1 mr-3 h-5 w-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex-1">
                      <div className="flex items-center">
                        <i className={`fas ${course.icon} text-blue-600 mr-2`}></i>
                        <span className="font-semibold">{course.name}</span>
                        {course.badge && (
                          <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-600 text-xs rounded-full">
                            {course.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{course.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* 其他需求 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                其他需求或問題
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="請告訴我們您的需求或想詢問的問題..."
              ></textarea>
            </div>

            {/* 提交按鈕 */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    提交中...
                  </span>
                ) : (
                  '送出預約'
                )}
              </button>
              <Link
                href="/"
                className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition text-center"
              >
                取消
              </Link>
            </div>
          </form>
        </div>

        {/* 說明區塊 */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3 flex items-center">
            <i className="fas fa-info-circle text-blue-600 mr-2"></i>
            預約流程說明
          </h3>
          <ol className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="font-bold text-blue-600 mr-2">1.</span>
              <span>填寫完整預約資料並送出</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-blue-600 mr-2">2.</span>
              <span>我們將在24小時內與您聯繫確認試聽時間</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-blue-600 mr-2">3.</span>
              <span>帶孩子來體驗精彩的課程內容</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-blue-600 mr-2">4.</span>
              <span>滿意再報名，無壓力！</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}














