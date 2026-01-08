import React from 'react'

function Navbar() {
  return (
    <div className='Navigation'>
      <nav className="nav-menu">
            <Link to="/home">Home</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/browse">Foods</Link>
            <Link to="/order">Order</Link>
            <Link to="/user">User</Link>
          </nav>
    </div>
  )
}

export default Navbar
