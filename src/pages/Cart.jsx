import React, {useState, useEffect } from 'react'
import Header from '../components/Header'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { incrementCart, removeCartItem, decrementCart, emptyCart } from '../redux/slices/cartSlice'
function Cart() {
  const userCart= useSelector(state=>state.cartReducer)
  const [cartTotal, setCartTotal] = useState(0)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(()=>{
    setCartTotal(userCart?.reduce((acc,cur)=>acc+cur.totalprice,0))
     Math.ceil(cartTotal)
  },[userCart])

const handleDecrementCart = (product)=>{
  if(product.quantity>1){
    dispatch(decrementCart(product.id))
  }else{
    dispatch(removeCartItem(product.id))
  }
}

const handleCheckout = ()=>{
  dispatch(emptyCart())
  Swal.fire({
        title: "Order Placed successfully!!!",
        text: "ThankYou for the purchase...",
        icon: "success",
        confirmButtonText: "ThankYou"
      })
      navigate('/')
}
  return (
<>
<Header/>
{ userCart?.length>0 ?
<div className='container pt-5'>
  <h1 className='text-danger my-5'>Cart Summary</h1>
  <div className='row mb-5'>
    <div className='col-md-8 border rounded p-5'>
     <table className='table'>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Image</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>...</th>
          </tr>
        </thead>
        <tbody>
          {userCart?.map((item,index)=>(
          <tr key={item?.id}>
            <td>{index+1}</td>
            <td>{item.title}</td>
            <td>
              <img 
                width={'50px'} 
                height={'50px'} 
                style={{ borderRadius: "50%", objectFit: 'cover' }} 
                src={item.thumbnail}
                alt="product" 
              />
            </td>
            <td>
              <div className='d-flex'>
                <button onClick={()=>handleDecrementCart(item)} className='btn fs-3'>-</button>
                <input 
                  type="text" 
                  style={{ width: '50px' }} 
                  value={item?.quantity} 
                  className='form-control' 
                  readOnly 
                />
                <button onClick={()=>dispatch(incrementCart(item?.id))} className='btn fs-3'>+</button>
              </div>
            </td>
            <td>${item?.totalprice}</td>
            <td>
              <button onClick={()=>dispatch(removeCartItem(item?.id))} className='btn btn-danger fs-5'>x</button>
            </td>
          </tr>

          ))}
        </tbody>
      </table>
      <div className='float-end mt-3'>
        <button onClick={()=>dispatch(emptyCart())} className='btn btn-danger'>Empty cart</button>
        <Link to={'/'} className='btn btn-info ms-5'>Shop More </Link>
      </div>
    </div>
    <div className='col-md-4 border rounded p-5'>
      <div>
        <h3>Total <span>{userCart?.length}</span>Items</h3>
        <h3>Total Amount: <span>${cartTotal}</span></h3>
        <hr />
        <div className='d-grid'><button onClick={handleCheckout} className=' btn btn-success'>CHECKOUT</button></div>
      </div>
    </div>
  </div>
</div>
:
          <div style={{height:'100vh'}} className='d-flex flex-column justify-content-center align-items-center'>
            <img className='w-25' src='https://bexcart.com/assets/images/empty-cart.gif'alt='wishlist'/>
            <h1>Your cart is empty!!</h1>
             <Link to={'/'} className='btn text-decoration-none text-light' style={{backgroundColor:"purple"}}>Add More</Link>
          </div>
      

}
</>
  )
}

export default Cart