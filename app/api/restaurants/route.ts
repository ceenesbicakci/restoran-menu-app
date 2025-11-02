import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const restaurants = await prisma.restaurant.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(restaurants)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, phone, address, themeColor } = body

    const restaurant = await prisma.restaurant.create({
      data: {
        name,
        description,
        phone,
        address,
        themeColor: themeColor || '#000000',
      }
    })

    return NextResponse.json(restaurant, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
