// Base URL configuration for QR codes and links
export function getBaseUrl() {
  // Server-side: use environment variable or infer from headers
  if (typeof window === 'undefined') {
    // Server-side
    return process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  }
  
  // Client-side: use current origin
  return window.location.origin
}

export const baseUrl = getBaseUrl()

