import { useState } from 'react'
import { api } from '../services/api'

export function EstimatorWidget() {
  const [input, setInput] = useState({ soilMoisturePct: 50, cropStage: 0.5, seasonIndex: 0.5, areaHectares: 1 })
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('idle')

  async function estimate() {
    setStatus('loading')
    try {
      const res = await api.post('/ai/estimate', input)
      setResult(res.prediction)
      setStatus('done')
    } catch (e) {
      setStatus('error')
    }
  }

  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="font-semibold mb-2">AI Resource Estimation</h3>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <NumberInput label="Soil Moisture %" value={input.soilMoisturePct} onChange={(v)=>setInput({...input, soilMoisturePct: v})} />
        <NumberInput label="Crop Stage (0-1)" step={0.05} value={input.cropStage} onChange={(v)=>setInput({...input, cropStage: v})} />
        <NumberInput label="Season Index (0-1)" step={0.05} value={input.seasonIndex} onChange={(v)=>setInput({...input, seasonIndex: v})} />
        <NumberInput label="Area (ha)" step={0.1} value={input.areaHectares} onChange={(v)=>setInput({...input, areaHectares: v})} />
      </div>
      <button className="bg-green-700 text-white px-4 py-2 rounded" onClick={estimate} disabled={status==='loading'}>
        {status==='loading' ? 'Estimating...' : 'Estimate'}
      </button>
      {result && (
        <div className="mt-3 text-sm">
          <div>Water Needed: <b>{result.waterNeededLiters}</b> liters</div>
          <div>Fertilizer: <b>{result.fertilizerKg}</b> kg</div>
        </div>
      )}
    </div>
  )
}

function NumberInput({ label, value, onChange, step = 1 }) {
  return (
    <label className="text-sm">
      <div className="text-gray-600">{label}</div>
      <input type="number" className="w-full border rounded px-2 py-1" value={value} step={step}
        onChange={e => onChange(parseFloat(e.target.value))} />
    </label>
  )
}
