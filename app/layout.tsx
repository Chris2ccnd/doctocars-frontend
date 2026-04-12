import './globals.css'

export const metadata = {
  title: 'DoctoCars/SOSMeca',
  description: 'Trouvez votre réparateur automobile à domicile',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
