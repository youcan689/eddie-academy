import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有報名記錄
export async function GET() {
  try {
    const enrollments = await prisma.enrollment.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        student: {
          include: {
            parent: true
          }
        },
        course: true
      }
    })

    return NextResponse.json(enrollments)
  } catch (error) {
    console.error('獲取報名記錄失敗:', error)
    return NextResponse.json(
      { error: '獲取報名記錄失敗' },
      { status: 500 }
    )
  }
}

// 新增報名（從課程訂購表單）
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // 先查找或創建家長
    let parent = await prisma.parent.findFirst({
      where: { phone: body.buyerPhone }
    })

    if (!parent) {
      parent = await prisma.parent.create({
        data: {
          name: body.buyerName,
          email: body.buyerEmail,
          phone: body.buyerPhone
        }
      })
    }

    // 查找或創建學生
    let student = await prisma.student.findFirst({
      where: {
        name: body.studentName,
        parentId: parent.id
      }
    })

    if (!student) {
      student = await prisma.student.create({
        data: {
          name: body.studentName,
          age: body.studentAge || '8-9',
          parentId: parent.id
        }
      })
    }

    // 查找課程
    const course = await prisma.course.findFirst({
      where: { name: body.courseName }
    })

    if (!course) {
      return NextResponse.json(
        { error: '找不到指定課程' },
        { status: 404 }
      )
    }

    // 創建報名記錄
    const enrollment = await prisma.enrollment.create({
      data: {
        studentId: student.id,
        courseId: course.id,
        paymentMethod: body.paymentMethod === 'credit' ? 'CREDIT_CARD' :
                       body.paymentMethod === 'transfer' ? 'TRANSFER' : 'CASH',
        paidAmount: course.currentPrice
      },
      include: {
        student: {
          include: { parent: true }
        },
        course: true
      }
    })

    return NextResponse.json(enrollment, { status: 201 })
  } catch (error) {
    console.error('新增報名記錄失敗:', error)
    return NextResponse.json(
      { error: '新增報名記錄失敗' },
      { status: 500 }
    )
  }
}
