import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有已審核的學員心得（用於前台展示）
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const all = searchParams.get('all') === 'true'

    const testimonials = await prisma.testimonial.findMany({
      where: all ? {} : { isApproved: true, isDisplayed: true },
      orderBy: { order: 'asc' }
    })

    return NextResponse.json(testimonials)
  } catch (error) {
    console.error('獲取學員心得失敗:', error)
    return NextResponse.json(
      { error: '獲取學員心得失敗' },
      { status: 500 }
    )
  }
}

// 新增學員心得
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const testimonial = await prisma.testimonial.create({
      data: {
        parentName: body.parentName,
        parentRole: body.parentRole,
        content: body.content,
        rating: body.rating || 5,
        isApproved: body.isApproved || false,
        isDisplayed: body.isDisplayed || false
      }
    })

    return NextResponse.json(testimonial, { status: 201 })
  } catch (error) {
    console.error('新增學員心得失敗:', error)
    return NextResponse.json(
      { error: '新增學員心得失敗' },
      { status: 500 }
    )
  }
}
