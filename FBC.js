import React, { useState } from 'react'

export default function FBC(props) {
    let [state, changeState] = useState()  
  return (
    <div>
      <p style={{ 
        background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
        padding: '20px',
        borderRadius: '10px',
        color: 'white',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        textAlign: 'center',
        fontSize: '1.2rem',
        fontFamily: 'Arial, sans-serif'
      }}> i am a hook {props.hobby}</p>
    </div>
  )
}
