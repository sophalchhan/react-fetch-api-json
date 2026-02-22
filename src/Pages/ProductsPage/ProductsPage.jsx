import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function ProductsPage({addtocart}) {
    const [products,setProducts]=useState([]);
    const [isloading,setLoading]=useState(true)


    useEffect(()=>{
        fetch("http://localhost:3000/products")
            .then(res=>res.json())
            .then(datas=>{
                setProducts(datas)
                setLoading(false)
            })
    },[]);

    if(isloading){
       return <h4 className='text-danger text-center'>Loading....</h4>
    }

  return (
    <div className='container'>
      <h3>All Products</h3>
      <div className='row g-3'>
        {products.map(pro=>(
            <div className='col-3' key={pro.id}>
                <div className='card'>
                    <div className='card-body'>
                        <img src={pro.image} alt="" style={{width:"250px",height:"250px",objectFit:"contain"}}/>
                    </div>
                    <div className='card-footer'>
                        <p>{pro.name.substring(0,25)}...</p>
                        <p>{pro.price}</p>
                        <Link className='btn btn-outline-success ms-1' to={`/products/${pro.id}`}>View product</Link>
                        <button className='btn btn-outline-primary ms-1' onClick={()=>addtocart(pro)}>cart</button>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default ProductsPage;
