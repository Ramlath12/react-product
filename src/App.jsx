import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {

  const [data, setData] = useState([])

  useEffect(() => {
    axios.get('https://dummyjson.com/products')
      .then((dt) => {
        setData(dt.data.products)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <h1>My Store</h1>
      </nav>

      {/* Product Cards */}
      <div className="container">
        {data.map((pro) => (
          <div className="card" key={pro.id}>

            <img
              src={pro.thumbnail}
              alt={pro.title}
              className="card-image"
            />

            <div className="card-body">
              <h2>{pro.title}</h2>

              <p className="brand">{pro.brand}</p>

              <p className="price">${pro.price}</p>

              <button>Buy Now</button>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}

export default App