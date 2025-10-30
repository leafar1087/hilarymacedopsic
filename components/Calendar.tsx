'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clock, CheckCircle } from 'react-icons/lu'

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00'
]

const availableSlots = {
  '2024-01-15': ['09:00', '10:30', '14:00', '16:00', '18:30'],
  '2024-01-16': ['09:30', '11:00', '15:00', '17:00', '19:00'],
  '2024-01-17': ['09:00', '10:00', '14:30', '16:30', '18:00'],
  '2024-01-18': ['10:30', '12:00', '15:30', '17:30', '19:30'],
  '2024-01-19': ['09:30', '11:30', '14:00', '16:00', '18:00']
}

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0]
  }

  const isDateAvailable = (date: Date) => {
    const dateStr = formatDate(date)
    return availableSlots[dateStr as keyof typeof availableSlots]?.length > 0
  }

  const isDateSelected = (date: Date) => {
    return selectedDate === formatDate(date)
  }

  const isTimeSelected = (time: string) => {
    return selectedTime === time
  }

  const isTimeAvailable = (time: string) => {
    if (!selectedDate) return false
    return availableSlots[selectedDate as keyof typeof availableSlots]?.includes(time)
  }

  const handleDateSelect = (date: Date) => {
    if (isDateAvailable(date)) {
      setSelectedDate(formatDate(date))
      setSelectedTime(null)
    }
  }

  const handleTimeSelect = (time: string) => {
    if (isTimeAvailable(time)) {
      setSelectedTime(time)
    }
  }

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const days = getDaysInMonth(currentMonth)
  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={handlePreviousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
            {days.map((day, index) => (
              <div key={index} className="aspect-square">
                {day ? (
                  <button
                    onClick={() => handleDateSelect(day)}
                    disabled={!isDateAvailable(day)}
                    className={`w-full h-full rounded-lg text-sm font-medium transition-colors ${
                      isDateSelected(day)
                        ? 'bg-terracota-500 text-white'
                        : isDateAvailable(day)
                        ? 'hover:bg-terracota-100 text-gray-900'
                        : 'text-gray-300 cursor-not-allowed'
                    }`}
                  >
                    {day.getDate()}
                  </button>
                ) : (
                  <div></div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-terracota-500 rounded-full"></div>
              <span>Disponible</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <span>No disponible</span>
            </div>
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Horarios disponibles
          </h3>
          
          {selectedDate ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>
                  {new Date(selectedDate).toLocaleDateString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    disabled={!isTimeAvailable(time)}
                    className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                      isTimeSelected(time)
                        ? 'bg-terracota-500 text-white'
                        : isTimeAvailable(time)
                        ? 'bg-gray-100 hover:bg-terracota-100 text-gray-900'
                        : 'bg-gray-50 text-gray-300 cursor-not-allowed'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>

              {selectedTime && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2 text-green-800">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Horario seleccionado</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    {new Date(selectedDate).toLocaleDateString('es-ES', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long'
                    })} a las {selectedTime}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Selecciona una fecha para ver los horarios disponibles</p>
            </div>
          )}
        </div>
      </div>

      {/* Continue Button */}
      {selectedDate && selectedTime && (
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button className="w-full btn-primary py-4 text-lg">
            Continuar con el pago
          </button>
        </div>
      )}
    </div>
  )
}
