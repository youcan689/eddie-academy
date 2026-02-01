import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有試聽預約
export async function GET() {
  try {
    const bookings = await prisma.trialBooking.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        courses: true,
        student: true
      }
    })

    return NextResponse.json(bookings)
  } catch (error) {
    console.error('獲取試聽預約失敗:', error)
    return NextResponse.json(
      { error: '獲取試聽預約失敗' },
      { status: 500 }
    )
  }
}

// 新增試聽預約（來自網站表單）
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // 查找選擇的課程
    const courseIds = body.courses || []
    const courses = await prisma.course.findMany({
      where: {
        slug: { in: courseIds }
      }
    })

    const booking = await prisma.trialBooking.create({
      data: {
        parentName: body.parentName,
        parentPhone: body.phone,
        parentEmail: body.email,
        studentName: body.childName,
        studentAge: body.childAge,
        message: body.message,
        courses: {
          connect: courses.map(c => ({ id: c.id }))
        }
      },
      include: {
        courses: true
      }
    })

    return NextResponse.json(booking, { status: 201 })
  } catch (error) {
    console.error('新增試聽預約失敗:', error)
    return NextResponse.json(
      { error: '新增試聽預約失敗' },
      { status: 500 }
    )
  }
}
