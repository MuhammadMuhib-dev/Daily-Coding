const products = [
  { id: 1, name: 'Laptop', price: 950 },
  { id: 2, name: 'Headphones', price: 60 },
  { id: 3, name: 'Keyboard', price: 35 },
];

export default function Products() {
  return (
    <div>
      <h2>Products</h2>
      <ul className="list">
        {products.map((p) => (
          <li key={p.id}>{p.name} - ${p.price}</li>
        ))}
      </ul>
    </div>
  );
}
