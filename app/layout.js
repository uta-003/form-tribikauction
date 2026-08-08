import './globals.css'

export const metadata = {
  title: 'Sistem Pengajuan & Layanan Unit',
  description: 'Form Pengajuan Cek Unit, Pengambilan Barang, dan Ambil Unit',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}