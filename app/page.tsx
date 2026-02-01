'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Home() {
  const [courses, setCourses] = useState<any[]>([])
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [coursesRes, testimonialsRes] = await Promise.all([
        fetch('/api/courses'),
        fetch('/api/testimonials')
      ])
      
      const coursesData = await coursesRes.json()
      const testimonialsData = await testimonialsRes.json()
      
      setCourses(coursesData)
      setTestimonials(testimonialsData)
    } catch (error) {
      console.error('載入資料失敗:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* 導航列 */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">Eddie Academy</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#courses" className="text-gray-700 hover:text-blue-600 transition">課程介紹</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition">學員回饋</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">聯絡我們</a>
              <Link href="/trial-booking" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                預約試聽
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero 區塊 */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            培養孩子的<span className="text-blue-600">未來競爭力</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            專業程式教育與大腦開發課程，讓孩子在快樂中學習，在學習中成長
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/trial-booking" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg">
              立即預約免費試聽
            </Link>
            <a href="#courses" className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition">
              查看課程
            </a>
          </div>
        </div>
      </section>

      {/* 特色區塊 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-brain text-3xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">專業師資</h3>
              <p className="text-gray-600">10年以上教學經驗，深入淺出的教學方式</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-3xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">小班教學</h3>
              <p className="text-gray-600">6-8人小班制，確保每位學生都能得到關注</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-certificate text-3xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">成效保證</h3>
              <p className="text-gray-600">完課學員滿意度達95%以上</p>
            </div>
          </div>
        </div>
      </section>

      {/* 課程區塊 */}
      <section id="courses" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">熱門課程</h2>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {courses.map((course) => (
                <div key={course.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
                  <div className="p-6">
                    {course.badge && (
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3
                        ${course.badge === '熱門' ? 'bg-red-100 text-red-600' : ''}
                        ${course.badge === '限額' ? 'bg-yellow-100 text-yellow-600' : ''}
                        ${course.badge === '新課' ? 'bg-green-100 text-green-600' : ''}
                      `}>
                        {course.badge}
                      </span>
                    )}
                    <div className="flex items-center mb-4">
                      <i className={`fas ${course.icon} text-4xl text-blue-600 mr-4`}></i>
                      <h3 className="text-2xl font-bold">{course.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{course.description}</p>
                    <ul className="space-y-2 mb-6">
                      {course.features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <i className="fas fa-check text-green-500 mr-2 mt-1"></i>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between border-t pt-4">
                      <div>
                        <span className="text-gray-400 line-through text-sm">NT$ {course.originalPrice.toLocaleString()}</span>
                        <span className="text-2xl font-bold text-blue-600 ml-2">NT$ {course.currentPrice.toLocaleString()}</span>
                      </div>
                      <Link href={`/courses/${course.slug}`} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        了解更多
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 學員回饋 */}
      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">家長與學員的肯定</h2>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.slice(0, 6).map((testimonial) => (
                <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-user text-blue-600"></i>
                    </div>
                    <div>
                      <h4 className="font-bold">{testimonial.parentName}</h4>
                      <p className="text-sm text-gray-500">{testimonial.parentRole}</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star text-yellow-400"></i>
                    ))}
                  </div>
                  <p className="text-gray-700">{testimonial.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 聯絡區塊 */}
      <section id="contact" className="py-20 px-4 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">準備好開始學習了嗎？</h2>
          <p className="text-xl mb-8">立即預約免費試聽課程，讓孩子體驗不一樣的學習方式</p>
          <Link href="/trial-booking" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg">
            立即預約試聽
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Eddie Academy</h3>
              <p className="text-gray-400">專業程式教育與大腦開發課程</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">快速連結</h4>
              <ul className="space-y-2">
                <li><a href="#courses" className="text-gray-400 hover:text-white">課程介紹</a></li>
                <li><a href="#testimonials" className="text-gray-400 hover:text-white">學員回饋</a></li>
                <li><Link href="/trial-booking" className="text-gray-400 hover:text-white">預約試聽</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">聯絡資訊</h4>
              <ul className="space-y-2 text-gray-400">
                <li><i className="fas fa-envelope mr-2"></i> youcan689@gmail.com</li>
                <li><i className="fas fa-map-marker-alt mr-2"></i> 台北市信義區</li>
              </ul>
              <div className="flex gap-4 mt-4">
                <a href="https://www.facebook.com/profile.php?id=100064000715053" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                  <i className="fab fa-facebook-f"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Eddie Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
