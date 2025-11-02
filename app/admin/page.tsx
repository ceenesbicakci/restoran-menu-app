import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import AdminLinkShare from '@/components/AdminLinkShare'

async function getRestaurants() {
  return await prisma.restaurant.findMany({
    orderBy: { createdAt: 'desc' }
  })
}

export default async function AdminPage() {
  const restaurants = await getRestaurants()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Restoranlar</h2>
        <Link
          href="/admin/restaurants/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Yeni Restoran
        </Link>
      </div>

      <AdminLinkShare />

      {restaurants.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-500 mb-4">Henüz restoran eklenmemiş.</p>
          <Link
            href="/admin/restaurants/new"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            İlk Restoranı Ekle
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <Link
              key={restaurant.id}
              href={`/admin/restaurants/${restaurant.id}`}
              className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-2">{restaurant.name}</h3>
              {restaurant.description && (
                <p className="text-gray-600 text-sm mb-4">
                  {restaurant.description}
                </p>
              )}
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: restaurant.themeColor }}
                />
                <span className="text-sm text-gray-500">
                  {restaurant.themeColor}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
