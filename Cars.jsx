import React from 'react'
import cars from './car'
function Cars() {
  return (
    <div>
  <div className="container">
        
        {
             cars.map((c,index)=>(
                <article key={index}>
                    <img src={c.url} />
                    <p>{c.name}</p>
                    
                </article>
             ))
            
        }
           
    </div>
    </div>

  )
    
  

    
  
}

export default Cars