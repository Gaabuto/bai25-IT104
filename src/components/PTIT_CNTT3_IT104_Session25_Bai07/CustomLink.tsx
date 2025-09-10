import React from 'react'
import { Link } from 'react-router-dom'

export default function CustomLink() {
  return (
    <div>
     <div style={{ margin: "20px" }}>
      <Link to="/home-page">Đi đến HomePage</Link>
    </div> 
    </div>
  )
}
