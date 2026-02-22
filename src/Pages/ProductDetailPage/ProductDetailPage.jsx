import React, { useEffect, useState } from 'react'
import { useParams,Link } from 'react-router-dom';

function ProductDetailPage() {
    const {id}=useParams();
    const [products,setProducts]=useState([]);
    
    useEffect(()=>{
        fetch(`http://localhost:3000/products/${id}`)
            .then(res=>res.json())
            .then(datas=>{
                setProducts(datas)
            })
    },[id]);

  return (
    <div className='row'>
      <div className='col-6'>
        <img className='ms-5' src={products.image} alt="" style={{maxHeight:"400px",objectFit:"contain"}} />
      </div>
      <div className='col-6'>
        <h3>{products.name}</h3>
        <h2 className='text-primary'>${products.price}</h2>
        {/* <p>{products.description}</p> */}
        <Link className="btn btn-secondary" to={"/products"}>Back to Product Page</Link>
      </div>
    </div>
  )
}

export default ProductDetailPage;
