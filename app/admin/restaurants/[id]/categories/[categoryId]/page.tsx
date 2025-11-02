'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

interface Category {
  id: string
  name: string
  description: string | null
  displayOrder: number
}

export default function CategoryPage() {
  const router = useRouter()
  const params = useParams()
  const restaurantId = params.id as string
  const categoryId = params.categoryId as string

  const [category, setCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    displayOrder: 0,
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    fetch(`/api/categories/${categoryId}`)
      .then((res) => res.json())
      .then((data) => {
        setCategory(data)
        setFormData({
          name: data.name,
          description: data.description || '',
          displayOrder: data.displayOrder || 0,
        })
        setFetching(false)
      })
      .catch(() => setFetching(false))
  }, [categoryId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(`/api/categories/${categoryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push(`/admin/restaurants/${restaurantId}`)
      } else {
        alert('Hata oluştu')
      }
    } catch (error) {
      console.error('Hata:', error)
      alert('Hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Bu kategoriyi silmek istediğinize emin misiniz?')) return

    try {
      const response = await fetch(`/api/categories/${categoryId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        router.push(`/admin/restaurants/${restaurantId}`)
      } else {
        alert('Hata oluştu')
      }
    } catch (error) {
      console.error('Hata:', error)
      alert('Hata oluştu')
    }
  }

  if (fetching) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p>Yükleniyor...</p>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p>Kategori bulunamadı</p>
        <Link href={`/admin/restaurants/${restaurantId}`} className="text-blue-600 hover:underline">
          ← Geri
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href={`/admin/restaurants/${restaurantId}`} className="text-blue-600 hover:underline">
          ← Geri
        </Link>
      </div>

      <h1 className="text-2xl font-bold mb-6">Kategori Düzenle</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Kategori Adı *</label>
          <input
            type="text"
            required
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
          <label className="block text-sm font-medium mb-1">Sıralama</label>
          <input
            type="number"
            value={formData.displayOrder}
            onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 0 })}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Kaydediliyor...' : 'Kaydet'}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Sil
          </button>
          <Link
            href={`/admin/restaurants/${restaurantId}`}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 inline-flex items-center"
          >
            İptal
          </Link>
        </div>
      </form>
    </div>
  )
}
