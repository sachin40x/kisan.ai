import { useEffect, useState } from 'react'
import { api } from '../services/api'

export function MarketWidget() {
  const [stateName, setStateName] = useState('Maharashtra')
  const [commodity, setCommodity] = useState('Wheat')
  const [rows, setRows] = useState([])
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    (async () => {
      try {
        setStatus('loading')
        const res = await api.get(`/market/prices?state=${encodeURIComponent(stateName)}&commodity=${encodeURIComponent(commodity)}`)
        setRows(res.prices || [])
        setStatus('done')
      } catch (e) {
        setStatus('error')
      }
    })()
  }, [stateName, commodity])

  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="font-semibold mb-2">Market Prices</h3>
      <div className="flex gap-2 mb-2">
        <input className="border rounded px-2 py-1" value={stateName} onChange={e=>setStateName(e.target.value)} />
        <input className="border rounded px-2 py-1" value={commodity} onChange={e=>setCommodity(e.target.value)} />
      </div>
      {status==='loading' && <p>Loading...</p>}
      <ul className="text-sm max-h-48 overflow-auto divide-y">
        {rows.slice(0, 6).map((r, i) => (
          <li key={i} className="py-1 flex justify-between">
            <span>{r.market} ({r.district})</span>
            <span>{r.modal_price || r.modal || r.price}</span>
          </li>
        ))}
      </ul>
    </div>
  )}
}
