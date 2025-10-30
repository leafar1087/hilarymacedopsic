'use client'

import { useState } from 'react'
import { CreditCard, Shield, Euro, Clock, CheckCircle, AlertCircle } from 'react-icons/lu'

const paymentMethods = [
  {
    id: 'stripe',
    name: 'Tarjeta de crédito/débito',
    icon: CreditCard,
    description: 'Visa, Mastercard, American Express',
    popular: true
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: Shield,
    description: 'Pago seguro con tu cuenta PayPal',
    popular: false
  }
]

const currencies = [
  { code: 'EUR', symbol: '€', name: 'Euro', rate: 1 },
  { code: 'USD', symbol: '$', name: 'Dólar', rate: 1.1 },
  { code: 'PEN', symbol: 'S/', name: 'Sol Peruano', rate: 3.7 },
  { code: 'MXN', symbol: '$', name: 'Peso Mexicano', rate: 20.5 },
  { code: 'COP', symbol: '$', name: 'Peso Colombiano', rate: 4500 },
  { code: 'CLP', symbol: '$', name: 'Peso Chileno', rate: 950 }
]

export default function PaymentInfo() {
  const [selectedMethod, setSelectedMethod] = useState('stripe')
  const [selectedCurrency, setSelectedCurrency] = useState('EUR')
  const [showCurrencySelector, setShowCurrencySelector] = useState(false)

  const basePrice = 80
  const selectedCurrencyData = currencies.find(c => c.code === selectedCurrency)
  const convertedPrice = selectedCurrencyData ? (basePrice * selectedCurrencyData.rate).toFixed(2) : basePrice

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
          Información de pago
        </h2>
        <p className="text-xl text-gray-600">
          Pago seguro y confidencial. Aceptamos múltiples métodos de pago.
        </p>
      </div>

      {/* Service Summary */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Resumen de tu reserva</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Consulta Individual (50 min)</span>
            <span className="font-medium">{basePrice}€</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Fecha y hora</span>
            <span className="font-medium">Por confirmar</span>
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-xl font-bold text-terracota-500">{basePrice}€</span>
            </div>
          </div>
        </div>
      </div>

      {/* Currency Selector */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Moneda de pago</h3>
          <button
            onClick={() => setShowCurrencySelector(!showCurrencySelector)}
            className="flex items-center space-x-2 text-terracota-600 hover:text-terracota-700 transition-colors"
          >
            <Euro className="w-4 h-4" />
            <span className="text-sm">Cambiar moneda</span>
          </button>
        </div>

        {showCurrencySelector && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {currencies.map((currency) => (
              <button
                key={currency.code}
                onClick={() => setSelectedCurrency(currency.code)}
                className={`p-3 rounded-lg border-2 transition-colors ${
                  selectedCurrency === currency.code
                    ? 'border-terracota-500 bg-terracota-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{currency.code}</div>
                  <div className="text-sm text-gray-600">{currency.name}</div>
                  <div className="text-sm text-terracota-600">
                    {currency.symbol}{convertedPrice}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Payment Methods */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">Método de pago</h3>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`w-full p-4 rounded-lg border-2 transition-colors ${
                selectedMethod === method.id
                  ? 'border-terracota-500 bg-terracota-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-4">
                <method.icon className="w-6 h-6 text-gray-600" />
                <div className="flex-1 text-left">
                  <div className="font-medium text-gray-900">{method.name}</div>
                  <div className="text-sm text-gray-600">{method.description}</div>
                </div>
                {method.popular && (
                  <span className="bg-terracota-100 text-terracota-700 px-2 py-1 rounded-full text-xs font-medium">
                    Recomendado
                  </span>
                )}
                <div className={`w-4 h-4 rounded-full border-2 ${
                  selectedMethod === method.id
                    ? 'border-terracota-500 bg-terracota-500'
                    : 'border-gray-300'
                }`}>
                  {selectedMethod === method.id && (
                    <CheckCircle className="w-4 h-4 text-white" />
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Security Information */}
      <div className="bg-green-50 rounded-xl p-6 border border-green-200">
        <div className="flex items-start space-x-3">
          <Shield className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-green-900 mb-2">Pago 100% seguro</h4>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Transacciones encriptadas con SSL</li>
              <li>• No almacenamos datos de tu tarjeta</li>
              <li>• Cumplimos con estándares PCI DSS</li>
              <li>• Protección contra fraude 24/7</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Payment Button */}
      <div className="space-y-4">
        <button className="w-full btn-primary py-4 text-lg">
          Proceder al pago - {selectedCurrencyData?.symbol}{convertedPrice}
        </button>
        
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
          <Shield className="w-4 h-4" />
          <span>Protegido por Stripe</span>
        </div>
      </div>

      {/* Important Notes */}
      <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-yellow-900 mb-2">Información importante</h4>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• El pago se procesará inmediatamente</li>
              <li>• Recibirás confirmación por email</li>
              <li>• Puedes cancelar con 24h de antelación</li>
              <li>• Se enviará recordatorio 24h antes</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span>Pago seguro</span>
        </div>
        <div className="flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span>Confidencialidad</span>
        </div>
        <div className="flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span>Cancelación flexible</span>
        </div>
      </div>
    </div>
  )
}
