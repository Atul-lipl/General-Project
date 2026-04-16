import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import axios from 'axios'

function App() {
  const [data, setData] = useState(null) // Use null to check if data has arrived
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/test')
        setData(JSON.stringify(res.data)) // Convert data to string for display
      } catch (err) {
        console.error("Error fetching data:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, []) 

  // Show a loading message while waiting
  if (loading) return <h1>Loading...</h1>

  return (
    <div>
      <h1 style={{ color: 'blue' }}>
        {data}
      </h1>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<h1>Welcome to the App</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App