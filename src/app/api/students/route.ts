import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有學生
export async function GET() {
  try {
    const students = await prisma.student.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        parent: true,
        enrollments: {
          include: { course: true }
        }
      }
    })

    return NextResponse.json(students)
  } catch (error) {
    console.error('獲取學生列表失敗:', error)
    return NextResponse.json(
      { error: '獲取學生列表失敗' },
      { status: 500 }
    )
  }
}

// 新增學生
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const student = await prisma.student.create({
      data: {
        name: body.name,
        age: body.age,
        grade: body.grade,
        school: body.school,
        notes: body.notes,
        parentId: body.parentId
      },
      include: {
        parent: true
      }
    })

    return NextResponse.json(student, { status: 201 })
  } catch (error) {
    console.error('新增學生失敗:', error)
    return NextResponse.json(
      { error: '新增學生失敗' },
      { status: 500 }
    )
  }
}
