import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Classic White Shirt', price: 2499, category: 'Men', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600' },
  { id: 2, name: 'Elegant Summer Collection', price: 3499, category: 'Women', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600' },
  { id: 3, name: 'Casual Denim Jacket', price: 4299, category: 'Men', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600' },
  { id: 4, name: 'Modern Fashion Outfit', price: 2999, category: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600' }
]

function App() {
  const [cart, setCart] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Karachi',
    payment: 'Cash on Delivery'
  })

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const addToCart = (product) => {
    setCart(current => {
      const existing = current.find(item => item.id === product.id)

      if (existing) {
        return current.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...current, { ...product, quantity: 1 }]
    })
    setOrderPlaced(false)
  }

  const changeQuantity = (id, amount) => {
    setCart(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  const removeItem = (id) => {
    setCart(current => current.filter(item => item.id !== id))
  }

  const handleChange = (event) => {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value
    })
  }

  const placeOrder = (event) => {
    event.preventDefault()

    if (!cart.length) return

    setOrderPlaced(true)
    setCart([])
    setShowCheckout(false)

    setCustomer({
      name: '',
      phone: '',
      address: '',
      city: 'Karachi',
      payment: 'Cash on Delivery'
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <header className="navbar">
        <a className="logo" href="#home">STYLE<span>HUB.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="cart-link" href="#shopping-cart">
          🛍️ Cart ({totalItems})
        </a>
      </header>

      {orderPlaced && (
        <div className="success-message">
          <h2>🎉 Order Placed Successfully!</h2>
          <p>Thank you for shopping with STYLEHUB.</p>
          <p>This is a demo order. No real order or payment was processed.</p>
          <button onClick={() => setOrderPlaced(false)}>
            Continue Shopping
          </button>
        </div>
      )}

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">NEW COLLECTION 2026</p>
          <h1>Wear Your<br />Own Style.</h1>
          <p>
            Discover fashion that makes you feel confident,
            comfortable and unique.
          </p>
          <a href="#shop" className="shop-btn">
            Explore Collection →
          </a>
        </div>
      </section>

      <section className="shop-section" id="shop">
        <p className="tagline">OUR COLLECTION</p>
        <h2>Trending Products</h2>

        <div className="products">
          {products.map(product => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <p className="category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="price">
                Rs. {product.price.toLocaleString('en-PK')}
              </p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="shopping-cart" id="shopping-cart">
        <p className="tagline">YOUR SHOPPING BAG</p>
        <h2>Shopping Cart ({totalItems})</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">
            Your cart is empty. Explore our collection!
          </p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-details">
                    <h3>{item.name}</h3>
                    <p>Rs. {item.price.toLocaleString('en-PK')}</p>

                    <div className="quantity-controls">
                      <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <strong>
                    Rs. {(item.price * item.quantity).toLocaleString('en-PK')}
                  </strong>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <h3>Total: Rs. {totalPrice.toLocaleString('en-PK')}</h3>

              <button onClick={() => {
                setShowCheckout(true)
                setTimeout(() => {
                  document.getElementById('checkout')?.scrollIntoView({
                    behavior: 'smooth'
                  })
                }, 50)
              }}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </section>

      {showCheckout && cart.length > 0 && (
        <section className="checkout-section" id="checkout">
          <p className="tagline">ALMOST THERE</p>
          <h2>Customer Checkout</h2>

          <form className="checkout-form" onSubmit={placeOrder}>
            <label>Full Name</label>
            <input
              name="name"
              value={customer.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <label>Phone Number</label>
            <input
              name="phone"
              type="tel"
              value={customer.phone}
              onChange={handleChange}
              placeholder="03XXXXXXXXX"
              pattern="[0-9+ -]{10,16}"
              required
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              value={customer.address}
              onChange={handleChange}
              placeholder="Enter your complete delivery address"
              rows="4"
              required
            />

            <label>City</label>
            <select
              name="city"
              value={customer.city}
              onChange={handleChange}
              required
            >
              <option>Karachi</option>
              <option>Lahore</option>
              <option>Islamabad</option>
              <option>Rawalpindi</option>
              <option>Faisalabad</option>
              <option>Multan</option>
              <option>Hyderabad</option>
              <option>Peshawar</option>
              <option>Quetta</option>
              <option>Other</option>
            </select>

            <label>Payment Method</label>
            <select
              name="payment"
              value={customer.payment}
              onChange={handleChange}
            >
              <option>Cash on Delivery</option>
            </select>

            <div className="checkout-summary">
              <h3>Order Summary</h3>
              <p>Total Items: {totalItems}</p>
              <h3>Grand Total: Rs. {totalPrice.toLocaleString('en-PK')}</h3>
            </div>

            <button type="submit" className="place-order-btn">
              Place Demo Order
            </button>
          </form>
        </section>
      )}

      <section className="about" id="about">
        <h2>Fashion Made for You</h2>
        <p>
          STYLEHUB brings together modern designs,
          everyday comfort and timeless fashion.
        </p>
      </section>

      <footer id="contact">
        <h2>STYLEHUB.</h2>
        <p>Your style, your statement.</p>
        <p>© 2026 STYLEHUB. Demo Portfolio Project.</p>
      </footer>
    </div>
  )
}

export default App