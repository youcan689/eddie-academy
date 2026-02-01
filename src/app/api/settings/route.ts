import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 獲取所有設定
export async function GET() {
  try {
    const settings = await prisma.setting.findMany()
    
    // 轉換為物件格式
    const settingsObj = settings.reduce((acc, setting) => {
      acc[setting.key] = setting.value
      return acc
    }, {} as Record<string, string>)

    return NextResponse.json(settingsObj)
  } catch (error) {
    console.error('獲取設定失敗:', error)
    return NextResponse.json(
      { error: '獲取設定失敗' },
      { status: 500 }
    )
  }
}

// 更新設定（需要管理員權限）
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()

    // 批量更新設定
    const promises = Object.entries(body).map(([key, value]) =>
      prisma.setting.upsert({
        where: { key },
        update: { value: value as string },
        create: {
          key,
          value: value as string
        }
      })
    )

    await Promise.all(promises)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('更新設定失敗:', error)
    return NextResponse.json(
      { error: '更新設定失敗' },
      { status: 500 }
    )
  }
}














