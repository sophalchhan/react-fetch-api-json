import React from 'react'
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className='container'>
      <h5>All Product</h5>
      <div className='row'>
        <div className='col-3'>
            <div className='card rounded-0'>
                <div className='card-body p-0'>
                    <img  className='w-100' src="https://i.pinimg.com/736x/aa/90/30/aa90309880001ddf6958040879586280.jpg" alt="" />
                </div>
                <div className='card-footer'>
                    <p className='fw-bold text-center'>Shirt</p>
                    <p className='fw-bold text-center'>$ 15.00</p>
                    <Link className='btn btn-outline-success ms-1'>View product</Link>
                    <Link className='btn btn-outline-primary ms-2'>Buy Now</Link>
                </div>
            </div>
        </div>
         <div className='col-3'>
            <div className='card rounded-0'>
                <div className='card-body p-0'>
                    <img  className='w-100' src="https://i.pinimg.com/736x/aa/90/30/aa90309880001ddf6958040879586280.jpg" alt="" />
                </div>
                <div className='card-footer'>
                    <p className='fw-bold text-center'>Shirt</p>
                    <p className='fw-bold text-center'>$ 15.00</p>
                    <Link className='btn btn-outline-success ms-1'>View product</Link>
                    <Link className='btn btn-outline-primary ms-2'>Buy Now</Link>
                </div>
            </div>
        </div>
         <div className='col-3'>
            <div className='card rounded-0'>
                <div className='card-body p-0'>
                    <img  className='w-100' src="https://i.pinimg.com/736x/aa/90/30/aa90309880001ddf6958040879586280.jpg" alt="" />
                </div>
                <div className='card-footer'>
                    <p className='fw-bold text-center'>Shirt</p>
                    <p className='fw-bold text-center'>$ 15.00</p>
                    <Link className='btn btn-outline-success ms-1'>View product</Link>
                    <Link className='btn btn-outline-primary ms-2'>Buy Now</Link>
                </div>
            </div>
        </div>
         <div className='col-3'>
            <div className='card rounded-0'>
                <div className='card-body p-0'>
                    <img  className='w-100' src="https://i.pinimg.com/736x/aa/90/30/aa90309880001ddf6958040879586280.jpg" alt="" />
                </div>
                <div className='card-footer'>
                    <p className='fw-bold text-center'>Shirt</p>
                    <p className='fw-bold text-center'>$ 15.00</p>
                    <Link className='btn btn-outline-success ms-1'>View product</Link>
                    <Link className='btn btn-outline-primary ms-2'>Buy Now</Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage;
