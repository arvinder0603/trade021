'use client'

import { useState, useRef, useEffect } from 'react'

interface Stock {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
}

const initialStocks: Stock[] = [
  { id: '1', symbol: 'AAPL', name: 'Apple Inc.', price: 175.43, change: 2.15, changePercent: 1.24, volume: 45234567 },
  { id: '2', symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.56, change: -1.23, changePercent: -0.85, volume: 23456789 },
  { id: '3', symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.85, change: 5.67, changePercent: 1.52, volume: 34567890 },
  { id: '4', symbol: 'AMZN', name: 'Amazon.com Inc.', price: 145.23, change: -0.45, changePercent: -0.31, volume: 56789012 },
  { id: '5', symbol: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: 8.90, changePercent: 3.72, volume: 78901234 },
  { id: '6', symbol: 'META', name: 'Meta Platforms Inc.', price: 312.78, change: 4.32, changePercent: 1.40, volume: 45678901 },
  { id: '7', symbol: 'NVDA', name: 'NVIDIA Corp.', price: 485.20, change: 12.45, changePercent: 2.64, volume: 67890123 },
  { id: '8', symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 156.34, change: -2.10, changePercent: -1.33, volume: 34567890 },
]

export default function Marketwatch() {
  const [stocks, setStocks] = useState<Stock[]>(initialStocks)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragStartPos = useRef<{ x: number; y: number } | null>(null)
  const itemRefs = useRef<(HTMLTableRowElement | null)[]>([])

  const handleMouseDown = (e: React.MouseEvent, index: number) => {
    // Only start drag on left mouse button
    if (e.button !== 0) return
    e.preventDefault()
    setDraggedIndex(index)
    setIsDragging(true)
    dragStartPos.current = { x: e.clientX, y: e.clientY }
    // Prevent text selection during drag
    document.body.style.userSelect = 'none'
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || draggedIndex === null) return

    // Calculate which item we're over by checking all table rows
    const elements = itemRefs.current.filter(Boolean) as HTMLTableRowElement[]
    let overIndex = -1
    
    elements.forEach((el, idx) => {
      if (idx === draggedIndex) return
      const rect = el.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        // Determine if we should insert above or below based on mouse position
        if (e.clientY < centerY) {
          overIndex = idx
        } else {
          overIndex = idx + 1
        }
      }
    })

    // Clamp the index to valid range
    if (overIndex === -1) {
      // Check if we're above first item or below last item
      if (elements.length > 0) {
        const firstRect = elements[0].getBoundingClientRect()
        const lastRect = elements[elements.length - 1].getBoundingClientRect()
        if (e.clientY < firstRect.top) {
          overIndex = 0
        } else if (e.clientY > lastRect.bottom) {
          overIndex = elements.length
        }
      }
    }

    // Adjust for the dragged item's position
    if (overIndex > draggedIndex) {
      overIndex--
    }

    if (overIndex !== -1 && overIndex !== draggedIndex && overIndex >= 0 && overIndex < stocks.length) {
      setDragOverIndex(overIndex)
    } else {
      setDragOverIndex(null)
    }
  }

  const handleMouseUp = () => {
    if (draggedIndex !== null && dragOverIndex !== null && draggedIndex !== dragOverIndex) {
      const newStocks = [...stocks]
      const [removed] = newStocks.splice(draggedIndex, 1)
      newStocks.splice(dragOverIndex, 0, removed)
      setStocks(newStocks)
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
    setIsDragging(false)
    dragStartPos.current = null
    document.body.style.userSelect = ''
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.body.style.userSelect = ''
      }
    }
  }, [isDragging, draggedIndex, dragOverIndex, stocks])

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num)
  }

  const formatVolume = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`
    }
    return num.toString()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            Marketwatch
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Drag and drop stocks to reorder them. Click and hold on a stock row to move it.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 dark:bg-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    Change
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    Change %
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    Volume
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {stocks.map((stock, index) => (
                  <tr
                    key={stock.id}
                    ref={(el) => {
                      itemRefs.current[index] = el
                    }}
                    onMouseDown={(e) => handleMouseDown(e, index)}
                    className={`
                      cursor-move transition-all duration-200 select-none
                      ${draggedIndex === index ? 'opacity-50 bg-slate-200 dark:bg-slate-600' : ''}
                      ${dragOverIndex === index && draggedIndex !== index ? 'bg-blue-50 dark:bg-blue-900/20 border-t-2 border-blue-500' : ''}
                      hover:bg-slate-50 dark:hover:bg-slate-700/50
                      ${isDragging && draggedIndex !== index ? '' : ''}
                    `}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {stock.symbol}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {stock.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        ${formatNumber(stock.price)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`text-sm font-semibold ${
                        stock.change >= 0 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {stock.change >= 0 ? '+' : ''}{formatNumber(stock.change)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`text-sm font-semibold ${
                        stock.changePercent >= 0 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {stock.changePercent >= 0 ? '+' : ''}{formatNumber(stock.changePercent)}%
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {formatVolume(stock.volume)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-center">
          <a
            href="/"
            className="inline-flex items-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}

