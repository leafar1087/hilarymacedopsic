export default function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Hilary Macedo",
    "jobTitle": "Psicóloga Clínica",
    "description": "Psicóloga especializada en dependencia emocional, rupturas, autoestima y ansiedad. Terapia online para España y Latinoamérica.",
    "url": "https://hilarymacedo.com",
    "image": "https://hilarymacedo.com/images/hilary-macedo-profile.jpg",
    "sameAs": [
      "https://instagram.com/hilarymacedo",
      "https://youtube.com/@hilarymacedo",
      "https://linkedin.com/in/hilarymacedo"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Madrid",
      "addressCountry": "ES"
    },
    "telephone": "+34612345678",
    "email": "hola@hilarymacedo.com",
    "knowsAbout": [
      "Dependencia emocional",
      "Rupturas amorosas",
      "Autoestima",
      "Ansiedad",
      "Terapia cognitivo-conductual",
      "Terapia de aceptación y compromiso"
    ],
    "alumniOf": "Universidad de Psicología",
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Licenciatura en Psicología",
        "credentialCategory": "degree"
      },
      {
        "@type": "EducationalOccupationalCredential", 
        "name": "Máster en Terapia Cognitivo-Conductual",
        "credentialCategory": "degree"
      }
    ]
  }

  const medicalBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Hilary Macedo - Psicóloga Online",
    "description": "Servicios de psicología online especializados en dependencia emocional, rupturas, autoestima y ansiedad.",
    "url": "https://hilarymacedo.com",
    "image": "https://hilarymacedo.com/images/hilary-macedo-logo.jpg",
    "telephone": "+34612345678",
    "email": "hola@hilarymacedo.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Madrid",
      "addressCountry": "ES"
    },
    "founder": {
      "@type": "Person",
      "name": "Hilary Macedo"
    },
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 40.4168,
        "longitude": -3.7038
      },
      "geoRadius": "10000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Servicios de Psicología Online",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Consulta Individual Online",
            "description": "Sesiones personalizadas de 50 minutos para trabajar dependencia emocional, ansiedad y autoestima.",
            "provider": {
              "@type": "Person",
              "name": "Hilary Macedo"
            }
          },
          "price": "80",
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Acompañamiento en Rupturas",
            "description": "Proceso guiado de 6-8 sesiones para sanar rupturas y cerrar ciclos de manera saludable.",
            "provider": {
              "@type": "Person",
              "name": "Hilary Macedo"
            }
          },
          "price": "450",
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Talleres y Microprogramas",
            "description": "Talleres temáticos de 2-4 semanas para trabajar aspectos específicos en entorno grupal.",
            "provider": {
              "@type": "Person",
              "name": "Hilary Macedo"
            }
          },
          "price": "120",
          "priceCurrency": "EUR"
        }
      ]
    }
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Cómo funcionan las sesiones online?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Las sesiones se realizan por videollamada en una plataforma segura y confidencial. Solo necesitas un lugar privado, buena conexión a internet y ganas de trabajar en tu proceso."
        }
      },
      {
        "@type": "Question",
        "name": "¿Cuántas sesiones necesito?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Depende de tu situación específica. Algunas personas ven cambios significativos en 4-6 sesiones, mientras que otras necesitan un proceso más largo. Lo importante es que vayamos evaluando el progreso juntas."
        }
      },
      {
        "@type": "Question",
        "name": "¿Atiendes fuera de España?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sí, atiendo a personas de Latinoamérica. Las sesiones se adaptan a tu zona horaria y utilizamos plataformas de pago internacionales para facilitar el proceso."
        }
      },
      {
        "@type": "Question",
        "name": "¿Cómo sé cuál servicio es mejor para mí?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Te recomiendo comenzar con una consulta inicial gratuita de 15 minutos. En esa conversación podremos identificar juntas cuál es el mejor camino para tu situación específica."
        }
      }
    ]
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": "https://hilarymacedo.com"
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )
}
