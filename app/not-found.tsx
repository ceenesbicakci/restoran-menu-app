import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-gray-600 mb-4">Menü bulunamadı</p>
        <p className="text-sm text-gray-500 mb-8">
          Bu QR kod geçersiz veya masa bulunamadı. Lütfen doğru QR kodu okutun.
        </p>
        <div className="space-y-2">
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 mr-2"
          >
            Ana Sayfaya Dön
          </Link>
          <Link
            href="/admin"
            className="inline-block bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
          >
            Admin Paneli
          </Link>
        </div>
      </div>
    </div>
  )
}
