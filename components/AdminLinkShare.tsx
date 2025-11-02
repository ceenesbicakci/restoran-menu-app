'use client'

export default function AdminLinkShare() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 
    (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')

  const handleCopy = () => {
    navigator.clipboard.writeText(`${baseUrl}/admin`)
    alert('Link kopyalandı!')
  }

  return (
    <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
      <h3 className="font-semibold text-blue-900 mb-2">📱 Admin Panel Linki</h3>
      <p className="text-sm text-blue-800 mb-2">
        Bu linki kaydet - her yerden admin paneline erişebilirsin:
      </p>
      <div className="flex gap-2 items-center">
        <code className="flex-1 bg-white px-3 py-2 rounded border text-sm break-all">
          {baseUrl}/admin
        </code>
        <button
          onClick={handleCopy}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm whitespace-nowrap"
        >
          Kopyala
        </button>
      </div>
    </div>
  )
}

