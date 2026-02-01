import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取統計數據（用於儀表板）
export async function GET() {
  try {
    const [
      totalStudents,
      activeEnrollments,
      pendingBookings,
      unreadMessages,
      totalRevenue
    ] = await Promise.all([
      // 總學生數
      prisma.student.count(),
      
      // 進行中的報名
      prisma.enrollment.count({
        where: {
          status: { in: ['ACTIVE', 'CONFIRMED'] }
        }
      }),
      
      // 待處理的試聽預約
      prisma.trialBooking.count({
        where: {
          status: { in: ['PENDING', 'CONTACTED'] }
        }
      }),
      
      // 未讀訊息
      prisma.contactMessage.count({
        where: { status: 'UNREAD' }
      }),
      
      // 總收入（已付款的報名）
      prisma.enrollment.aggregate({
        where: { paymentStatus: 'PAID' },
        _sum: { paidAmount: true }
      })
    ])

    // 每月報名趨勢
    const monthlyEnrollments = await prisma.$queryRaw<Array<{ month: string; count: number }>>`
      SELECT 
        strftime('%Y-%m', enrollmentDate) as month,
        COUNT(*) as count
      FROM Enrollment
      WHERE enrollmentDate >= date('now', '-6 months')
      GROUP BY strftime('%Y-%m', enrollmentDate)
      ORDER BY month ASC
    `

    // 課程受歡迎程度
    const popularCourses = await prisma.course.findMany({
      include: {
        _count: {
          select: { enrollments: true }
        }
      },
      orderBy: {
        enrollments: {
          _count: 'desc'
        }
      },
      take: 5
    })

    return NextResponse.json({
      totalStudents,
      activeEnrollments,
      pendingBookings,
      unreadMessages,
      totalRevenue: totalRevenue._sum.paidAmount || 0,
      monthlyEnrollments,
      popularCourses: popularCourses.map(course => ({
        name: course.name,
        enrollmentCount: course._count.enrollments
      }))
    })
  } catch (error) {
    console.error('獲取統計數據失敗:', error)
    return NextResponse.json(
      { error: '獲取統計數據失敗' },
      { status: 500 }
    )
  }
}














