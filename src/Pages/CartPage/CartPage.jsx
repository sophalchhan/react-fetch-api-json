import React from 'react'

function CartPage({cart,removecart}) {
  if(cart.lenght===0){
    return <h3 className='text-center'>Empty cart</h3>
  }

  const total=cart.reduce((sum,item)=>sum+item.price,0);

  return (
    <div>
      <h3 className='text-center'>Your Cart</h3>

      <table className='table table-bordered'>
        <thead  className='table-primary'>
            <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {cart.map((item,index)=>(
              <tr key={index}>
                <td>
                  <img src={item.image} alt="" width={"60px"}/>
                </td>
                <td>{item.title}</td>
                <td>{item.price}</td>
                <td>
                  <button className='btn btn-outline-danger' onClick={()=>removecart(index)}>Remove</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <h4 className='text-end text-success'>Total: ${total.toFixed(2)}</h4>
    </div>
  )
}

export default CartPage;
