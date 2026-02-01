import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有課程
export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      include: {
        teacher: {
          select: {
            id: true,
            name: true
          }
        }
      }
    })

    // 將 features 從 JSON 字串轉換為陣列
    const coursesWithFeatures = courses.map(course => ({
      ...course,
      features: JSON.parse(course.features)
    }))

    return NextResponse.json(coursesWithFeatures)
  } catch (error) {
    console.error('獲取課程失敗:', error)
    return NextResponse.json(
      { error: '獲取課程失敗' },
      { status: 500 }
    )
  }
}

// 新增課程（需要管理員權限）
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const course = await prisma.course.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        features: JSON.stringify(body.features),
        originalPrice: body.originalPrice,
        currentPrice: body.currentPrice,
        sessions: body.sessions,
        badge: body.badge,
        isFeatured: body.isFeatured || false,
        icon: body.icon,
        teacherId: body.teacherId
      }
    })

    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    console.error('新增課程失敗:', error)
    return NextResponse.json(
      { error: '新增課程失敗' },
      { status: 500 }
    )
  }
}
