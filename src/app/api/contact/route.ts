import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有聯絡訊息
export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(messages)
  } catch (error) {
    console.error('獲取聯絡訊息失敗:', error)
    return NextResponse.json(
      { error: '獲取聯絡訊息失敗' },
      { status: 500 }
    )
  }
}

// 新增聯絡訊息
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const message = await prisma.contactMessage.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        subject: body.subject,
        message: body.message
      }
    })

    return NextResponse.json(message, { status: 201 })
  } catch (error) {
    console.error('新增聯絡訊息失敗:', error)
    return NextResponse.json(
      { error: '新增聯絡訊息失敗' },
      { status: 500 }
    )
  }
}
