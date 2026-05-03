import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

const API = 'https://api.freeapi.app/api/v1/public/randomproducts'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (!mounted) return
        // Normalize common API shapes to an array of products
        const payload = data?.data ?? data
        let list = []
        if (Array.isArray(payload)) list = payload
        else if (Array.isArray(payload?.data)) list = payload.data
        else if (Array.isArray(data?.data?.data)) list = data.data.data
        else if (Array.isArray(payload?.products)) list = payload.products
        else if (Array.isArray(payload?.items)) list = payload.items
        else if (Array.isArray(payload?.results)) list = payload.results
        else list = Array.isArray(data) ? data : [payload]

        setProducts(list.slice(0, 24))
      })
      .catch((err) => {
        if (!mounted) return
        setError(err.message)
      })
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
    }
  }, [])

  if (loading) return <div className="status">Loading products…</div>
  if (error) return <div className="status error">Error: {error}</div>

  return (
    <section className="product-list">
      {products.length === 0 ? (
        <div className="status">No products found.</div>
      ) : (
        <div className="grid">
          {products.map((p, i) => (
            <ProductCard key={p.id ?? p._id ?? i} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}
