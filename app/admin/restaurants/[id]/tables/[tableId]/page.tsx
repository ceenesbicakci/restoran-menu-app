'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { QRCodeSVG } from 'qrcode.react'

interface Table {
  id: string
  tableNumber: string
  qrCode: string
}

export default function TablePage() {
  const router = useRouter()
  const params = useParams()
  const restaurantId = params.id as string
  const tableId = params.tableId as string

  const [table, setTable] = useState<Table | null>(null)
  const [formData, setFormData] = useState({
    tableNumber: '',
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    fetch(`/api/tables/${tableId}`)
      .then((res) => res.json())
      .then((data) => {
        setTable(data)
        setFormData({
          tableNumber: data.tableNumber,
        })
        setFetching(false)
      })
      .catch(() => setFetching(false))
  }, [tableId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(`/api/tables/${tableId}`, {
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
    if (!confirm('Bu masayı silmek istediğinize emin misiniz?')) return

    try {
      const response = await fetch(`/api/tables/${tableId}`, {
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

  if (!table) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p>Masa bulunamadı</p>
        <Link href={`/admin/restaurants/${restaurantId}`} className="text-blue-600 hover:underline">
          ← Geri
        </Link>
      </div>
    )
  }

  // Use environment variable for production, or current origin for local dev
  const baseUrl = typeof window !== 'undefined' 
    ? (process.env.NEXT_PUBLIC_APP_URL || window.location.origin)
    : ''
  const qrUrl = `${baseUrl}/menu/${restaurantId}/${table.qrCode}`

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href={`/admin/restaurants/${restaurantId}`} className="text-blue-600 hover:underline">
          ← Geri
        </Link>
      </div>

      <h1 className="text-2xl font-bold mb-6">Masa Düzenle</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">Masa Numarası *</label>
          <input
            type="text"
            required
            value={formData.tableNumber}
            onChange={(e) => setFormData({ ...formData, tableNumber: e.target.value })}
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

      {/* QR Code Display */}
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <h2 className="text-lg font-semibold mb-4">QR Kod</h2>
        <div className="flex justify-center mb-4">
          <QRCodeSVG value={qrUrl} size={200} />
        </div>
        <p className="text-xs text-gray-500 break-all mb-2">{qrUrl}</p>
        <button
          onClick={() => {
            navigator.clipboard.writeText(qrUrl)
            alert('URL kopyalandı!')
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
        >
          URL'yi Kopyala
        </button>
      </div>
    </div>
  )
}
