export function ProductGrid({ products }) {
  if (products.length === 0) {
    return <p className="muted">No products found.</p>
  }

  return (
    <ul className="grid">
      {products.map((product) => (
        <li key={product.id} className="card">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="card-image"
            loading="lazy"
            width="300"
            height="300"
          />
          <h3>{product.title}</h3>
          <p className="muted">{product.category}</p>
          <p className="price">{product.price} RWF</p>
        </li>
      ))}
    </ul>
  )
}