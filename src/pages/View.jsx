import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'
import Swal from 'sweetalert2'

function View() {
  const { id } = useParams()

  const { allProducts } = useSelector(state => state.productReducer)
  const userWishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)

  const [product, setProduct] = useState({})

  const dispatch = useDispatch()

  useEffect(() => {
    setProduct(allProducts.find(item => item?.id == id))
  }, [allProducts, id])

  const handleWishlist = () => {
    const existingProduct = userWishlist?.find(
      item => item?.id == product?.id
    )

    if (existingProduct) {
      Swal.fire({
        title: "Already Added",
        text: "Product already in Wishlist",
        icon: "warning",
        confirmButtonText: "Ok"
      })
    } else {
      dispatch(addToWishlist(product))

      Swal.fire({
        title: "Success",
        text: "Product Added to Wishlist",
        icon: "success",
        confirmButtonText: "Ok"
      })
    }
  }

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
      <Header />

      <div className='container my-5'>
        <div
          style={{ minHeight: '80vh' }}
          className='row pt-5 align-items-center'
        >
          <div className="col-lg-6">
            <img
              className='img-fluid'
              src={product?.images}
              alt=""
            />

            <div className='d-flex justify-content-evenly mt-5'>
              <button
                onClick={handleWishlist}
                className='btn btn-info'
              >
                ADD TO WISHLIST
              </button>

              <button
                onClick={handleCart}
                className='btn btn-success'
              >
                ADD TO CART
              </button>
            </div>
          </div>

          <div className="col-lg-6">
            <h3>{product?.title}</h3>
            <h2 className='text-danger'>$ {product?.price}</h2>
            <h4>Brand: {product?.brand}</h4>
            <h4>Category: {product?.category}</h4>
            <h4>Description: {product?.description}</h4>

            <h3 className='mt-4'>Client Reviews:</h3>

            {product?.reviews?.map((item, index) => (
              <div
                key={index}
                className='border rounded p-2 shadow mb-3'
              >
                <p>
                  <span className='fw-bold'>Comment:</span>{" "}
                  {item?.comment}
                </p>

                <p>
                  Rating: {item?.rating}{' '}
                  <FontAwesomeIcon
                    icon={faStar}
                    className='text-warning'
                  />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default View