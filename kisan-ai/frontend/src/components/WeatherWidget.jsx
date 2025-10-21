import { useEffect, useState } from 'react'
import { api } from '../services/api'

export function WeatherWidget() {
  const [data, setData] = useState(null)
  const [city, setCity] = useState('Delhi')
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    (async () => {
      try {
        setStatus('loading')
        const res = await api.get(`/weather/forecast?city=${encodeURIComponent(city)}`)
        setData(res.forecast)
        setStatus('done')
      } catch (e) {
        setStatus('error')
      }
    })()
  }, [city])

  return (
    <div className="bg-white rounded shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">Weather</h3>
        <input className="border rounded px-2 py-1" value={city} onChange={e => setCity(e.target.value)} />
      </div>
      {status==='loading' && <p>Loading...</p>}
      {data && data.list?.length > 0 && (
        <ul className="text-sm space-y-1 max-h-48 overflow-auto">
          {data.list.slice(0, 5).map((d, i) => (
            <li key={i} className="flex justify-between">
              <span>{new Date(d.dt * 1000).toLocaleString()}</span>
              <span>{Math.round(d.main.temp)}°C</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
