import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const table = await prisma.table.findUnique({
      where: { id: params.id },
      include: {
        restaurant: true
      }
    })

    if (!table) {
      return NextResponse.json({ error: 'Masa bulunamadı' }, { status: 404 })
    }

    return NextResponse.json(table)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { tableNumber } = body

    const table = await prisma.table.update({
      where: { id: params.id },
      data: {
        tableNumber,
      }
    })

    return NextResponse.json(table)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.table.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Masa silindi' })
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
