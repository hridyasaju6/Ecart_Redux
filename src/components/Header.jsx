import { faTruck } from '@fortawesome/free-regular-svg-icons'
import { faHeart, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Badge, Container, Nav, Navbar } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../redux/slices/productSlice'
import { faCartPlus } from '@fortawesome/free-solid-svg-icons'

function Header({ insideHeader }) {
  const dispatch = useDispatch()
const userWishlist = useSelector(state=>state.wishlistReducer)
const userCart= useSelector(state=>state.cartReducer)


  return (
    <Navbar expand="lg" className=" fixed-top" style={{backgroundColor:"purple"}}>
      <Container>
        <Navbar.Brand href="#home">
          <Link to={'/'} className='text-light text-decoration-none fw-bold'>
            <FontAwesomeIcon icon={faTruckFast} /> Ecart
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {insideHeader && (
              <Nav.Item>
                <input 
                  onChange={e => dispatch(searchProduct(e.target.value.toLowerCase()))} 
                  type="text" 
                  className="form-control" 
                  placeholder="Search Products Here!!!" 
                />
              </Nav.Item>
            )}
            <Link to={'/wishlist'} className='text-light text-decoration-none fw-bold me-3'>
              <FontAwesomeIcon icon={faHeart} className='btn text-danger' />
              Wishlist <Badge pill bg="secondary">{userWishlist?.length}</Badge>
            </Link>
            <Link to={'/cart'} className='text-light text-decoration-none fw-bold'>
              <FontAwesomeIcon icon={faCartPlus} className='btn text-success' />
              Cart <Badge pill bg="secondary">{userCart?.length}</Badge>
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header