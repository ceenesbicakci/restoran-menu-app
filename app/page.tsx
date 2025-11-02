import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export default async function Home() {
  const restaurants = await prisma.restaurant.findMany({
    take: 1,
    include: {
      tables: {
        take: 1,
      },
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          🍽️ Restoran Menü
        </h1>
        <p className="text-gray-600 mb-8">
          QR kod ile menü görüntüleme sistemi
        </p>

        {restaurants.length > 0 && restaurants[0].tables.length > 0 ? (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800 mb-2">
                <strong>Demo Menü:</strong>
              </p>
              <Link
                href={`/menu/${restaurants[0].id}/${restaurants[0].tables[0].qrCode}`}
                className="text-blue-600 hover:underline font-medium"
              >
                {restaurants[0].name} - Masa {restaurants[0].tables[0].tableNumber}
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-yellow-800 mb-2">
              Henüz restoran eklenmemiş.
            </p>
          </div>
        )}

        <div className="mt-8 pt-6 border-t">
          <Link
            href="/admin"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium"
          >
            Admin Paneli →
          </Link>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          <p>Müşteriler QR kod ile menüyü görüntüleyebilir</p>
        </div>
      </div>
    </div>
  )
}
