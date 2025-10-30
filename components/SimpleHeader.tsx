'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SimpleHeader() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-white shadow-lg z-50">
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-terracota-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="font-serif text-xl font-semibold text-gray-900">
              Hilary Macedo
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-terracota-500">
              Inicio
            </Link>
            <Link href="/sobre-mi" className="text-sm font-medium text-gray-700 hover:text-terracota-500">
              Sobre mí
            </Link>
            <Link href="/servicios" className="text-sm font-medium text-gray-700 hover:text-terracota-500">
              Servicios
            </Link>
            <Link href="/agenda" className="text-sm font-medium text-gray-700 hover:text-terracota-500">
              Agenda
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/agenda"
              className="bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
            >
              Reservar sesión
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-terracota-500"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-6 space-y-4">
              <Link href="/" className="block text-base font-medium text-gray-700 hover:text-terracota-500">
                Inicio
              </Link>
              <Link href="/sobre-mi" className="block text-base font-medium text-gray-700 hover:text-terracota-500">
                Sobre mí
              </Link>
              <Link href="/servicios" className="block text-base font-medium text-gray-700 hover:text-terracota-500">
                Servicios
              </Link>
              <Link href="/agenda" className="block text-base font-medium text-gray-700 hover:text-terracota-500">
                Agenda
              </Link>
              <Link
                href="/agenda"
                className="block bg-terracota-500 hover:bg-terracota-600 text-white font-medium py-3 px-4 rounded-lg text-center"
              >
                Reservar sesión
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}


