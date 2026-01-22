import React, { useState, useEffect } from 'react'
import { Card } from '../types'
import { cardService } from '../services/cardService'

interface CardSelectorProps {
  selectedCardId: number | null;
  onSelectCard: (cardId: number | null) => void;
  bankId?: number | null;
  disabled?: boolean;
}

const CardSelector: React.FC<CardSelectorProps> = ({ 
  selectedCardId, 
  onSelectCard, 
  bankId, 
  disabled = false 
}) => {
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const data = await cardService.getAll(bankId || undefined)
        setCards(data)
      } catch (err) {
        setError('Failed to fetch cards')
        console.error('Error fetching cards:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCards()
  }, [bankId])

  const handleCardSelect = (cardId: number) => {
    onSelectCard(cardId === selectedCardId ? null : cardId)
  }

  if (loading) {
    return <div className="p-4 text-center">Loading cards...</div>
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">{error}</div>
  }

  if (cards.length === 0) {
    return <div className="p-4 text-center text-gray-500">No cards available</div>
  }

  return (
    <div className="card-selector">
      <h3 className="text-lg font-medium mb-3">Select Card</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => !disabled && handleCardSelect(card.id)}
            className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200
              ${selectedCardId === card.id 
                ? 'border-blue-500 bg-blue-50 shadow-md' 
                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex items-center">
              <div className="w-12 h-8 bg-blue-100 rounded mr-3 flex items-center justify-center">
                <span className="text-blue-600 font-bold">card</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">{card.name}</h4>
                {card.cashback_rate && (
                  <p className="text-sm text-green-600">Cashback: {card.cashback_rate}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CardSelector