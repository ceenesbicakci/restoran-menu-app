import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const restaurantId = searchParams.get('restaurantId')

    const categories = await prisma.category.findMany({
      where: restaurantId ? { restaurantId } : undefined,
      include: {
        items: true
      },
      orderBy: { displayOrder: 'asc' }
    })

    return NextResponse.json(categories)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, restaurantId, displayOrder } = body

    const category = await prisma.category.create({
      data: {
        name,
        description,
        restaurantId,
        displayOrder: displayOrder || 0,
      }
    })

    return NextResponse.json(category, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
