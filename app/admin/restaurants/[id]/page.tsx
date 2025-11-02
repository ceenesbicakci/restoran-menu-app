import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import RestaurantManagement from '@/components/RestaurantManagement'

interface PageProps {
  params: {
    id: string
  }
}

async function getRestaurant(id: string) {
  return await prisma.restaurant.findUnique({
    where: { id },
    include: {
      categories: {
        include: {
          items: {
            orderBy: { displayOrder: 'asc' }
          }
        },
        orderBy: { displayOrder: 'asc' }
      },
      tables: {
        orderBy: { tableNumber: 'asc' }
      }
    }
  })
}

export default async function RestaurantPage({ params }: PageProps) {
  const restaurant = await getRestaurant(params.id)

  if (!restaurant) {
    notFound()
  }

  return <RestaurantManagement restaurant={restaurant} />
}
