import { Metadata } from 'next'
import SimpleHero from '@/components/SimpleHero'

export const metadata: Metadata = {
  title: 'Hilary Macedo - Psicóloga Online | Dependencia Emocional y Terapia Online',
  description: 'Psicóloga especializada en dependencia emocional, rupturas, autoestima y ansiedad. Terapia online para España y Latinoamérica. Reserva tu sesión.',
  openGraph: {
    title: 'Hilary Macedo - Psicóloga Online | Dependencia Emocional y Terapia Online',
    description: 'Psicóloga especializada en dependencia emocional, rupturas, autoestima y ansiedad. Terapia online para España y Latinoamérica.',
    images: [
      {
        url: '/images/hilary-macedo-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Hilary Macedo - Psicóloga Online',
      },
    ],
  },
}

export default function HomePage() {
  return (
    <>
      <SimpleHero />
    </>
  )
}
