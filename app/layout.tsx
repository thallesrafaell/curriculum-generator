import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gerador de Currículo | Crie seu CV profissional online',
  description: 'Crie seu currículo profissional de forma interativa. Edite diretamente no layout final e gere um PDF otimizado para ATS, pronto para enviar aos recrutadores.',
  keywords: ['currículo', 'gerador de currículo', 'CV', 'resume', 'PDF', 'ATS', 'profissional'],
  authors: [{ name: 'Thalles Ferreira' }],
  openGraph: {
    title: 'Gerador de Currículo | Crie seu CV profissional online',
    description: 'Crie seu currículo profissional de forma interativa. Edite diretamente no layout final e gere um PDF otimizado para ATS.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gerador de Currículo | CV profissional online',
    description: 'Edite seu currículo diretamente no layout e gere PDF otimizado para ATS.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Gerador de Currículo',
    description: 'Ferramenta online para criar currículos profissionais com edição inline e exportação PDF otimizada para ATS.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
    },
  }

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
