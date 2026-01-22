import React, { useState, useEffect } from 'react'
import { userSelectionService } from '../../services'
import MonthYearSelector from './MonthYearSelector'

interface UserSelectionSummaryProps {
  userId: string;
}

const UserSelectionSummary: React.FC<UserSelectionSummaryProps> = ({ userId }) => {
  const [year, setYear] = useState(new Date().getFullYear())
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [summary, setSummary] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleMonthYearChange = (selectedYear: number, selectedMonth: number) => {
    setYear(selectedYear)
    setMonth(selectedMonth)
  }

  useEffect(() => {
    const fetchSummary = async () => {
      if (userId && month && year) {
        setLoading(true)
        setError(null)
        try {
          const data = await userSelectionService.getSummary(userId, year, month)
          setSummary(data)
        } catch (err) {
          setError('Failed to fetch selection summary')
          console.error('Error fetching summary:', err)
        } finally {
          setLoading(false)
        }
      }
    }

    fetchSummary()
  }, [userId, month, year])

  return (
    <div className="user-selection-summary">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Cashback Selections</h2>
      
      <MonthYearSelector 
        onSelectionChange={handleMonthYearChange}
        initialYear={year}
        initialMonth={month}
      />
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      {loading ? (
        <div className="p-4 text-center">Loading...</div>
      ) : summary ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
            <h3 className="font-medium text-gray-800">
              Selections for {new Date(year, month - 1).toLocaleString('default', { month: 'long' })} {year}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {summary.total_selections} {summary.total_selections === 1 ? 'selection' : 'selections'}
            </p>
          </div>
          
          {summary.total_selections === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No cashback selections found for this period.
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {summary.selections.map((selection: any) => (
                <div key={selection.selection_id} className="p-4 flex items-center">
                  <div className="flex-shrink-0">
                    {selection.bank_logo_url ? (
                      <img 
                        src={selection.bank_logo_url} 
                        alt={selection.bank_name} 
                        className="w-10 h-10 rounded-full object-contain border border-gray-200"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">{selection.bank_name[0]}</span>
                      </div>
                    )}
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center">
                      <h4 className="font-medium text-gray-800">{selection.card_name}</h4>
                      <span className="ml-2 text-sm text-gray-500">({selection.bank_name})</span>
                    </div>
                    <div className="flex items-center mt-1">
                      {selection.category_icon_url ? (
                        <img 
                          src={selection.category_icon_url} 
                          alt={selection.category_name} 
                          className="w-5 h-5 rounded-full object-contain"
                        />
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
                          <span className="text-gray-500 text-xs">{selection.category_name[0]}</span>
                        </div>
                      )}
                      <span className="ml-2 text-sm text-gray-600">{selection.category_name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}

export default UserSelectionSummary