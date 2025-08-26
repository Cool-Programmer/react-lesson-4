import { useState } from 'react'

import Header from './components/Header/Header'
import Products from './components/Products/Products'

import Basket from './components/Basket/Basket';

function App(props) {

  const [cart, setCart] = useState([]);

  const handleAddToCart = (product, quantity) => {
    // Find where we are in te array
    const existingProductIndex = cart.findIndex(item => item.product.id === product.id);

    console.log(existingProductIndex)

    // If it already exists
    if (existingProductIndex >= 0) {
      // Create new array as append the second array
      const updatedCart = [...cart];
      // Add also to the quantity
      updatedCart[existingProductIndex].quantity += quantity;
      setCart(updatedCart);
    } else {
      setCart([...cart, { product, quantity }]);
    }
  };

  return (
    <>
      <Header 
        logoCDNUrl={props.logoCDNUrl} 
        menuItems={props.menuItems} 
      />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-10">
            <Products 
              products={props.products}
              onAddToCart={handleAddToCart}
            />
          </div>
          <div className="col-md-2">
            <Basket cartItems={cart} />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
