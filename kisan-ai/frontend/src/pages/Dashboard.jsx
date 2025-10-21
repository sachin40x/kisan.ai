import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchInventory } from '../store/slices/inventorySlice'
import { WeatherWidget } from '../components/WeatherWidget'
import { MarketWidget } from '../components/MarketWidget'
import { EstimatorWidget } from '../components/EstimatorWidget'

export default function Dashboard() {
  const dispatch = useAppDispatch()
  const { items, status } = useAppSelector(s => s.inventory)

  useEffect(() => {
    dispatch(fetchInventory())
  }, [dispatch])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-2 bg-white rounded shadow p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">Inventory</h2>
        </div>
        {status === 'loading' && <p>Loading...</p>}
        <ul className="divide-y">
          {items.slice(0, 10).map(it => (
            <li key={it._id} className="py-2 flex justify-between">
              <span>{it.name} — {it.quantity} {it.unit}</span>
              {it.expiryDate && <span className="text-sm text-red-600">Exp: {new Date(it.expiryDate).toLocaleDateString()}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-4">
        <WeatherWidget />
        <MarketWidget />
      </div>
      <div className="md:col-span-3">
        <EstimatorWidget />
      </div>
    </div>
  )
}
