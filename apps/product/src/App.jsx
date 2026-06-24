
import './App.css'

function App() {
  const products = [
  { id: 1, name: "Wireless Mouse", price: 25.99 },
  { id: 2, name: "Mechanical Keyboard", price: 79.99 },
  { id: 3, name: "Noise-Canceling Headphones", price: 199.50 },
  { id: 4, name: "USB-C Hub", price: 34.99 },
  { id: 5, name: "Ergonomic Office Chair", price: 249.00 },
  { id: 6, name: "Laptop Stand", price: 22.50 },
  { id: 7, name: "HD Webcam", price: 59.99 },
  { id: 8, name: "Desk Lamp", price: 29.00 },
  { id: 9, name: "External SSD", price: 89.99 },
  { id: 10, name: "Smart Plug", price: 15.00 }
];


  return (
    <div className='product-page'>
        {
          products.map((item) => {
            return (
              <div className='product-card'>
                <span>Product name is <b>{item?.name}</b></span>
                <br/>
                 <span>Product price is <b>{item?.price}</b></span>
              </div>
            )
          })
        }
    </div>
  )
}

export default App
