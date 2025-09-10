import React from 'react'
import { useParams } from 'react-router-dom'
import {data} from './ProductManager'
export default function ProductDetail() {
    const param = useParams();
    const result = data.filter((item: any) => item.id == param.id);
  return (

    
    <div>
      <h1>Product Detail</h1>
      <p>ID: {result[0].id}</p>
      <p>Name: {result[0].name}</p>
      <p>Price: {result[0].price}</p>
    </div>
  )
}
