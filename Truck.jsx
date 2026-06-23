import React from 'react'
import trucks from './trucks'

function Truck() {
  return (
    <div>
        <h1>Truck Info</h1>
    <div className="container">
        {
        trucks.map((truck,index)=>(
            <article key={index}>
            <img src ={truck.url}/>
            <p><strong>{truck.name}</strong></p>
            </article>
        
        )
        )}
      
    </div>
    </div>
  )
}

export default Truck
