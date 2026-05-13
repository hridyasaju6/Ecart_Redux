import React from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faEnvelope, faPhone, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { faFacebookF, faTwitter, faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons'

function Footer() {
  return (
    <div style={{ backgroundColor: "purple" }} className='text-light p-5'>

      <div className='d-flex justify-content-evenly'>

        {/* LEFT SECTION */}
        <div style={{ width: '400px' }}>
          <h3>
            <FontAwesomeIcon icon={faTruckFast} /> E Cart
          </h3>
          <p>Designed and built with all the love in the world by the Luminar team with the help of our contributors.</p>
          <p>Code licensed Luminar, docs CC BY 3.0.</p>
          <p>Currently v5.3.2.</p>
        </div>

        {/* LINKS */}
        <div className='d-flex flex-column '>
          <h3>Links</h3>
          <Link to='/' className="text-light text-decoration-none">Home</Link>
          <Link to='/wishlist' className="text-light text-decoration-none">Wishlist</Link>
          <Link to='/cart' className="text-light text-decoration-none">Cart</Link>
        </div>

        {/* GUIDES */}
        <div className='d-flex flex-column'>
          <h3>Guides</h3>
          <Link to='/' className="text-light text-decoration-none">Bootstrap</Link>
          <Link to='/wishlist' className="text-light text-decoration-none">Redux</Link>
          <Link to='/cart' className="text-light text-decoration-none">React</Link>
        </div>

        {/* CONTACT */}
        <div className='d-flex flex-column'>
          <h3>Contact Us</h3>

          <div className='d-flex mb-2'>
            <input type="text" placeholder='Email Here!!' className='form-control' />
            <button className='btn'>
              <FontAwesomeIcon className='text-light' icon={faArrowRight} />
            </button>
          </div>

          <div className='d-flex justify-content-between align-items-center mt-4'>
            <FontAwesomeIcon icon={faFacebookF} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faWhatsapp} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faEnvelope} />
            <FontAwesomeIcon icon={faPhone} />
          </div>

        </div>

      </div>
    </div>
  )
}

export default Footer