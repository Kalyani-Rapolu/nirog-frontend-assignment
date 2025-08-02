import React, { useState } from 'react'
import mockData from '../services/mockData'

function isOutOfRange(value, range) {
  const [min, max] = range.split('-').map(v => parseFloat(v.trim()))
  return value < min || value > max
}

function TestTable() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortKey, setSortKey] = useState(null)
  const [sortAsc, setSortAsc] = useState(true)
  const [data, setData] = useState(mockData)

  const filteredData = data.filter(item =>
    item.parameter.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSort = (key) => {
    const sorted = [...filteredData].sort((a, b) => {
      if (typeof a[key] === 'string') {
        return sortAsc
          ? a[key].localeCompare(b[key])
          : b[key].localeCompare(a[key])
      } else {
        return sortAsc ? a[key] - b[key] : b[key] - a[key]
      }
    })
    setData(sorted)
    setSortKey(key)
    setSortAsc(!sortAsc)
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Search Parameter..."
        className="mb-4 p-2 border rounded w-full"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="overflow-x-auto">
        <table className="table-auto w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 cursor-pointer" onClick={() => handleSort('parameter')}>Parameter</th>
              <th className="p-2">Unit</th>
              <th className="p-2 cursor-pointer" onClick={() => handleSort('value')}>Value</th>
              <th className="p-2">Reference Range</th>
              <th className="p-2">Abnormal</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((test, idx) => {
              const range = test.gender === 'Male' ? test.referenceRangeMale : test.referenceRangeFemale
              const abnormal = isOutOfRange(test.value, range)

              return (
                <tr key={idx} className={abnormal ? 'bg-red-100' : 'bg-white'}>
                  <td className="p-2 border">{test.parameter}</td>
                  <td className="p-2 border">{test.unit}</td>
                  <td className="p-2 border">{test.value}</td>
                  <td className="p-2 border">{range}</td>
                  <td className="p-2 border">{abnormal ? 'Yes' : 'No'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TestTable
