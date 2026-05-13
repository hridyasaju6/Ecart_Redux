import React from 'react'
import { useParams } from 'react-router-dom'

function ProductDetails() {

  const { id } = useParams()

  return (
    <div className="container mt-5">
      <div className="row">

        {/* LEFT SIDE */}
        <div className="col-md-5 text-center">
          <img src="/p1.png" width="300" alt="product" />

          {/* BUTTONS SIDE BY SIDE */}
          <div className="d-flex gap-3 mt-3 justify-content-center">
            <button className="btn btn-primary">
              Add to Wishlist
            </button>

            <button className="btn btn-success">
              Add to Cart
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-7">

          <p>PID: {id}</p>

          <h1 className="fw-bold">
            Essence Mascara Lash Princess
          </h1>

          <h3 className="text-danger">$9.99</h3>

          <p><b>Brand:</b> Essence</p>
          <p><b>Category:</b> Beauty</p>

          <p>
            <b>Description:</b> Popular mascara for volumizing and lengthening lashes. 
            Perfect for everyday use with long-lasting effect.
          </p>

          <h5 className="mt-4">Client Reviews</h5>

          <div className="border p-2 mb-2">
            <b>Eleanor Collins:</b> Would not recommend! <br />
            Rating: ⭐⭐⭐
          </div>

          <div className="border p-2 mb-2">
            <b>Lucas Gordon:</b> Very satisfied! <br />
            Rating: ⭐⭐⭐⭐
          </div>

        </div>

      </div>
    </div>
  )
}

export default ProductDetails