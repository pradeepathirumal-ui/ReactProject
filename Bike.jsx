import React from 'react'
import bikes from './bikes';

function Bike() {
  return (
    <div>
        <h1>Bike Info</h1>
        <div className="container">

        {bikes.map((bike,index)=>(
            <article key={index}>
                <img src={bike.url}/>
                <p><strong>{bike.name}</strong></p>
            </article>
        ))
    }
      </div>
    </div>
  )
}

export default Bike
