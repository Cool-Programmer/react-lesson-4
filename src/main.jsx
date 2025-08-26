import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import {logoCDNUrl, menuItems} from './data/Constants'
import {products} from './data/db.jsx'

createRoot(document.getElementById('root')).render(
    <App logoCDNUrl={logoCDNUrl} menuItems={menuItems} products={products}/>
)
