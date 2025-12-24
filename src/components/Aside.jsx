import React from 'react'
import { Link } from 'react-router'

function Aside() {
  return (
    <div className='admin-aside'>
        <h2>Aside</h2>
        <ul>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/add-product">Add Product</Link></li>
        </ul>
    </div>
  )
}

export default Aside