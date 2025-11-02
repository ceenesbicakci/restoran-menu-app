import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import MenuDisplay from '@/components/MenuDisplay'

interface PageProps {
  params: {
    restaurantId: string
    tableId: string
  }
}

async function getMenuData(restaurantId: string, tableId: string) {
  // Masa doğrulaması
  const table = await prisma.table.findFirst({
    where: {
      restaurantId,
      qrCode: tableId,
    },
  })

  if (!table) {
    return null
  }

  const restaurant = await prisma.restaurant.findUnique({
    where: { id: restaurantId },
    include: {
      categories: {
        include: {
          items: {
            where: { available: true },
            orderBy: { displayOrder: 'asc' }
          }
        },
        orderBy: { displayOrder: 'asc' }
      }
    }
  })

  return restaurant
}

export default async function MenuPage({ params }: PageProps) {
  try {
    const restaurant = await getMenuData(params.restaurantId, params.tableId)

    if (!restaurant) {
      notFound()
    }

    return <MenuDisplay restaurant={restaurant} />
  } catch (error) {
    console.error('Menu page error:', error)
    notFound()
  }
}
