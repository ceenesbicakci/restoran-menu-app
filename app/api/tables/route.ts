import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { randomBytes } from 'crypto'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const restaurantId = searchParams.get('restaurantId')

    const tables = await prisma.table.findMany({
      where: restaurantId ? { restaurantId } : undefined,
      orderBy: { tableNumber: 'asc' }
    })

    return NextResponse.json(tables)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tableNumber, restaurantId } = body

    // Unique QR kod oluştur
    const qrCode = randomBytes(16).toString('hex')

    const table = await prisma.table.create({
      data: {
        tableNumber,
        restaurantId,
        qrCode,
      }
    })

    return NextResponse.json(table, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
