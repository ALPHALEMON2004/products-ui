import React from 'react'

export default function ProductCard({ product }) {
  const img = product?.images?.[0] || product?.image || product?.thumbnail || ''
  const title = product?.title || product?.name || 'Untitled product'
  const price = product?.price ?? product?.salePrice ?? null
  const description = product?.description || product?.shortDescription || ''

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {img ? (
          // eslint-disable-next-line jsx-a11y/img-redundant-alt
          <img src={img} alt={title} className="product-image" />
        ) : (
          <div className="product-image placeholder">No image</div>
        )}
      </div>
      <div className="product-body">
        <h3 className="product-title">{title}</h3>
        {price !== null && <div className="product-price">${price}</div>}
        <p className="product-desc">{description}</p>
      </div>
    </article>
  )
}
