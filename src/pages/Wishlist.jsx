import React from 'react'
import Header from '../components/Header'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux'
import { removeWishlist } from '../redux/slices/wishlistSlice';
import Swal from 'sweetalert2'
import { addToCart } from '../redux/slices/cartSlice'

function Wishlist() {
 const userWishlist = useSelector(state=>state.wishlistReducer)
 const dispatch = useDispatch()
const userCart= useSelector(state=>state.cartReducer)


const handleCart = () => {
  const existingProduct = userCart?.find(
    item => item?.id == product?.id
  )

  dispatch(addToCart(product))

  if (existingProduct) {
    Swal.fire({
      title: "Success",
      text: "Product Quantity Incremented",
      icon: "success",
      confirmButtonText: "Ok"
    })
  } else {
    Swal.fire({
      title: "Success",
      text: "Product Added to Cart",
      icon: "success",
      confirmButtonText: "Ok"
    })
  }
}


  return (
    <>
      <Header/>
      <div className='container my-5'>
      {userWishlist?.length>0 ?
          <>
            <h1 className='pt-5 text-primary'>User Wishlist</h1>
            <div className='row pt-5'>
              {/* Duplicating Card */}
              {userWishlist?.map(item=>(
              <div className='col-md-3 mb-2'>
                {/* card */}
                <Card className='rounded shadow border'>
                  <Card.Img style={{ height: '250px' }} variant="top" src={item?.thumbnail} />
                  <Card.Body className='text-center'>
                    <Card.Title>{item?.title}</Card.Title>
                    <div className='d-flex justify-content-evenly'>
                      <button onClick={()=>dispatch(removeWishlist(item?.id))} className='btn text-danger fs-4'><FontAwesomeIcon icon={faHeartCircleXmark}/></button>
                      <button className='btn text-success fs-4'><FontAwesomeIcon icon={faCartPlus}/></button>
  
                    </div>
                  </Card.Body>
                </Card>
              </div>

              ))
              }
            </div>
          </>
          :
          <div style={{height:'100vh'}} className='d-flex flex-column justify-content-center align-items-center'>
            <img className='w-25' src='https://bexcart.com/assets/images/empty-cart.gif'alt='wishlist'/>
            <h1>Your Wishlist is empty!!</h1>
             <Link to={'/'} className='btn text-decoration-none text-light' style={{backgroundColor:"purple"}}>Add More</Link>
          </div>
      }
      </div>
    </>
  )
}

export default Wishlist