import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有家長
export async function GET() {
  try {
    const parents = await prisma.parent.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        students: {
          include: {
            enrollments: {
              include: { course: true }
            }
          }
        }
      }
    })

    return NextResponse.json(parents)
  } catch (error) {
    console.error('獲取家長列表失敗:', error)
    return NextResponse.json(
      { error: '獲取家長列表失敗' },
      { status: 500 }
    )
  }
}

// 新增家長
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const parent = await prisma.parent.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        address: body.address,
        lineId: body.lineId,
        notes: body.notes
      }
    })

    return NextResponse.json(parent, { status: 201 })
  } catch (error) {
    console.error('新增家長失敗:', error)
    return NextResponse.json(
      { error: '新增家長失敗' },
      { status: 500 }
    )
  }
}
