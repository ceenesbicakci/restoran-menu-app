'use client'

import { useState } from 'react'
import Link from 'next/link'
import { QRCodeSVG } from 'qrcode.react'

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  image: string | null
  available: boolean
  displayOrder: number
  categoryId: string
}

interface Category {
  id: string
  name: string
  description: string | null
  displayOrder: number
  items: MenuItem[]
}

interface Table {
  id: string
  tableNumber: string
  qrCode: string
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
  tables: Table[]
}

interface RestaurantManagementProps {
  restaurant: Restaurant
}

export default function RestaurantManagement({ restaurant }: RestaurantManagementProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'menu' | 'tables'>('info')
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: restaurant.name,
    description: restaurant.description || '',
    phone: restaurant.phone || '',
    address: restaurant.address || '',
    themeColor: restaurant.themeColor,
  })

  const handleSave = async () => {
    try {
      const response = await fetch(`/api/restaurants/${restaurant.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        setEditing(false)
        window.location.reload()
      }
    } catch (error) {
      console.error('Kaydetme hatası:', error)
    }
  }

  // Use environment variable for production, or current origin for local dev
  const baseUrl = typeof window !== 'undefined' 
    ? (process.env.NEXT_PUBLIC_APP_URL || window.location.origin)
    : ''

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/admin" className="text-blue-600 hover:underline">
          ← Geri
        </Link>
      </div>

      {/* Tabs */}
      <div className="border-b mb-6">
        <div className="flex gap-4">
          {(['info', 'menu', 'tables'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-4 font-medium ${
                activeTab === tab
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'info' && 'Bilgiler'}
              {tab === 'menu' && 'Menü'}
              {tab === 'tables' && 'Masalar'}
            </button>
          ))}
        </div>
      </div>

      {/* Info Tab */}
      {activeTab === 'info' && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Restoran Bilgileri</h2>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Düzenle
              </button>
            )}
          </div>

          {editing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Ad</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Açıklama</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Telefon</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Adres</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tema Rengi</label>
                <input
                  type="color"
                  value={formData.themeColor}
                  onChange={(e) => setFormData({ ...formData, themeColor: e.target.value })}
                  className="w-full h-10 rounded-lg"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  Kaydet
                </button>
                <button
                  onClick={() => {
                    setEditing(false)
                    setFormData({
                      name: restaurant.name,
                      description: restaurant.description || '',
                      phone: restaurant.phone || '',
                      address: restaurant.address || '',
                      themeColor: restaurant.themeColor,
                    })
                  }}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
                >
                  İptal
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p><strong>Ad:</strong> {restaurant.name}</p>
              {restaurant.description && (
                <p><strong>Açıklama:</strong> {restaurant.description}</p>
              )}
              {restaurant.phone && (
                <p><strong>Telefon:</strong> {restaurant.phone}</p>
              )}
              {restaurant.address && (
                <p><strong>Adres:</strong> {restaurant.address}</p>
              )}
              <div className="flex items-center gap-2">
                <strong>Tema Rengi:</strong>
                <div
                  className="w-8 h-8 rounded-full border"
                  style={{ backgroundColor: restaurant.themeColor }}
                />
                <span>{restaurant.themeColor}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Menu Tab */}
      {activeTab === 'menu' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Menü Kategorileri</h2>
            <Link
              href={`/admin/restaurants/${restaurant.id}/categories/new`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              + Yeni Kategori
            </Link>
          </div>

          {restaurant.categories.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-500 mb-4">Henüz kategori eklenmemiş.</p>
              <Link
                href={`/admin/restaurants/${restaurant.id}/categories/new`}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                İlk Kategoriyi Ekle
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {restaurant.categories.map((category) => (
                <div key={category.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/restaurants/${restaurant.id}/categories/${category.id}/items/new`}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                      >
                        + Ürün Ekle
                      </Link>
                      <Link
                        href={`/admin/restaurants/${restaurant.id}/categories/${category.id}`}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                      >
                        Düzenle
                      </Link>
                    </div>
                  </div>
                  {category.items.length > 0 ? (
                    <div className="grid gap-2 md:grid-cols-2">
                      {category.items.map((item) => (
                        <div key={item.id} className="border rounded p-3 flex justify-between">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-600">{item.price.toFixed(2)} ₺</p>
                          </div>
                          <Link
                            href={`/admin/restaurants/${restaurant.id}/items/${item.id}`}
                            className="text-blue-600 hover:underline text-sm"
                          >
                            Düzenle
                          </Link>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Bu kategoride ürün yok.</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tables Tab */}
      {activeTab === 'tables' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Masalar</h2>
            <Link
              href={`/admin/restaurants/${restaurant.id}/tables/new`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              + Yeni Masa
            </Link>
          </div>

          {restaurant.tables.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-500 mb-4">Henüz masa eklenmemiş.</p>
              <Link
                href={`/admin/restaurants/${restaurant.id}/tables/new`}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                İlk Masayı Ekle
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
              {restaurant.tables.map((table) => {
                const qrUrl = `${baseUrl}/menu/${restaurant.id}/${table.qrCode}`
                return (
                  <div key={table.id} className="bg-white rounded-lg shadow p-6 text-center">
                    <h3 className="font-semibold mb-4">Masa {table.tableNumber}</h3>
                    <div className="flex justify-center mb-4">
                      <QRCodeSVG value={qrUrl} size={150} />
                    </div>
                    <p className="text-xs text-gray-500 mb-2 break-all">{qrUrl}</p>
                    <Link
                      href={`/admin/restaurants/${restaurant.id}/tables/${table.id}`}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Düzenle
                    </Link>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
