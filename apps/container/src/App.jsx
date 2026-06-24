import { useState } from 'react'
import React, { Suspense, lazy } from 'react';
import './App.css'

// Dynamically import the button from the remote application
const ProductApp = lazy(() => import('product/App'));

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
        <div className='main-container-text'> 
          This is the main container app
        </div>

        

         {/* Suspense shows a loading fallback while the remote app code transfers over the network */}
      <Suspense fallback={<div className='feature-one-app'>
           Clicking on this will take to feature/sub application
        </div>}>
        <ProductApp />
      </Suspense>
   </div>
  )
}

export default App
