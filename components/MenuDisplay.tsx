'use client'

import { useState } from 'react'
import Image from 'next/image'

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  image: string | null
  available: boolean
  displayOrder: number
}

interface Category {
  id: string
  name: string
  description: string | null
  displayOrder: number
  items: MenuItem[]
}

interface Restaurant {
  id: string
  name: string
  description: string | null
  phone: string | null
  address: string | null
  logo: string | null
  themeColor: string
  categories: Category[]
}

interface MenuDisplayProps {
  restaurant: Restaurant
}

export default function MenuDisplay({ restaurant }: MenuDisplayProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    restaurant.categories[0]?.id || null
  )

  const currentCategory = restaurant.categories.find(
    (cat) => cat.id === selectedCategory
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header 
        className="bg-white shadow-sm sticky top-0 z-10"
        style={{ borderTop: `4px solid ${restaurant.themeColor}` }}
      >
        <div className="max-w-4xl mx-auto px-4 py-6">
          {restaurant.logo && (
            <div className="mb-4">
              <Image
                src={restaurant.logo}
                alt={restaurant.name}
                width={120}
                height={120}
                className="rounded-lg"
              />
            </div>
          )}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {restaurant.name}
          </h1>
          {restaurant.description && (
            <p className="text-gray-600">{restaurant.description}</p>
          )}
          {(restaurant.phone || restaurant.address) && (
            <div className="mt-4 text-sm text-gray-500">
              {restaurant.phone && <p>📞 {restaurant.phone}</p>}
              {restaurant.address && <p>📍 {restaurant.address}</p>}
            </div>
          )}
        </div>
      </header>

      {/* Category Tabs */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {restaurant.categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              style={
                selectedCategory === category.id
                  ? { backgroundColor: restaurant.themeColor }
                  : {}
              }
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <main className="max-w-4xl mx-auto px-4 pb-8">
        {currentCategory && currentCategory.items.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {currentCategory.items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  {item.image && (
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="rounded-lg object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="text-gray-600 text-sm mb-2">
                        {item.description}
                      </p>
                    )}
                    <p className="font-bold text-lg" style={{ color: restaurant.themeColor }}>
                      {item.price.toFixed(2)} ₺
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">Bu kategoride ürün bulunmamaktadır.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>Menüyü beğendiyseniz lütfen personeli çağırın 👋</p>
        </div>
      </footer>
    </div>
  )
}
