import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Product from './Product.jsx'

createRoot(document.getElementById('root')).
render(
  <>
    <App/>
    <Product/>
  </>
)
