import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Nav(){
  return (
    <nav>
      <div className="brand">Coppel React</div>
      <ul>
        <li><NavLink to="/" end>Inicio</NavLink></li>
        <li><NavLink to="/about">Nosotros</NavLink></li>
        <li><NavLink to="/products">Productos</NavLink></li>
        <li><NavLink to="/contact">Contacto</NavLink></li>
      </ul>
    </nav>
  );
}
