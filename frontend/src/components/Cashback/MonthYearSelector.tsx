import React, { useState, useEffect } from 'react'

interface MonthYearSelectorProps {
  onSelectionChange: (year: number, month: number) => void;
  initialYear?: number;
  initialMonth?: number;
}

const MonthYearSelector: React.FC<MonthYearSelectorProps> = ({ 
  onSelectionChange, 
  initialYear, 
  initialMonth 
}) => {
  const currentYear = new Date().getFullYear()
  const currentMonth = new Date().getMonth() + 1 // Month is 0-indexed in JS

  const [year, setYear] = useState(initialYear || currentYear)
  const [month, setMonth] = useState(initialMonth || currentMonth)

  // Generate years (current year and next year)
  const years = [currentYear, currentYear + 1]

  // Generate months
  const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' },
  ]

  useEffect(() => {
    onSelectionChange(year, month)
  }, [year, month, onSelectionChange])

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setYear(parseInt(e.target.value))
  }

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMonth(parseInt(e.target.value))
  }

  return (
    <div className="month-year-selector flex flex-wrap gap-4 items-end mb-6">
      <div>
        <label htmlFor="year-select" className="block text-sm font-medium text-gray-700 mb-1">
          Year
        </label>
        <select
          id="year-select"
          value={year}
          onChange={handleYearChange}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {years.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>
      
      <div>
        <label htmlFor="month-select" className="block text-sm font-medium text-gray-700 mb-1">
          Month
        </label>
        <select
          id="month-select"
          value={month}
          onChange={handleMonthChange}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {months.map(m => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default MonthYearSelector