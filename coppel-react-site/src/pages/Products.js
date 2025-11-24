import React from 'react';
export default function Products(){
  const prods = [
    {id:1, name:'Celular Samsung', price:3500},
    {id:2, name:'Laptop HP', price:14500},
    {id:3, name:'Tenis Deportivos', price:950}
  ];
  return (
    <div className="card">
      <h1>Productos destacados</h1>
      <ul>
        {prods.map(p=>(
          <li key={p.id}>{p.name} — ${p.price}</li>
        ))}
      </ul>
    </div>
  );
}