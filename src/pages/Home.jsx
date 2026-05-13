import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'
import { getAllProducts } from '../redux/slices/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
function Home() {

   const {loading,
          allProducts,
          error} = useSelector(state=>state.productReducer)
    const dispatch = useDispatch()      
   
    // Pagination logic
    const [currentPage, setCurrentPage] = useState(1)
    const productPerPage = 8
    const totalPages = Math.ceil(allProducts?.length/productPerPage)
    const currentPageLastIndex = currentPage * productPerPage
    const currentPageFirstIndex = currentPageLastIndex - productPerPage
    const visibleProductsArray = allProducts?.slice(currentPageFirstIndex,currentPageLastIndex)

    useEffect(()=>{
        dispatch(getAllProducts())
    },[])
    const navigaetNextPage =()=>{
      currentPage != totalPages && setCurrentPage(currentPage+1)
    }
    const navigaetPrevPage =()=>{
      currentPage != 1 && setCurrentPage(currentPage-1)
    }
    return (
        <>
            <Header insideHeader/>
            <div className='m-5'>
            {
                loading ?
                <div className='text-center my-5 p-5 fw-bolder'>Loading...</div>
                :
                <div className='row pt-5'>
                  {/* Duplicating Card */}
                  {
                    allProducts?.length >0 ?
                    visibleProductsArray?.map(product=>(
                        <div className='col-md-3 mb-2'>
                    {/* Card */}
                      <Card className='rounded shadow border'>
                         <Card.Img style={{height: '250px'}} variant='top' src={product?.thumbnail}/>     
                         <Card.Body className='text-center'>
                            <Card.Title>{product?.title}</Card.Title>
                            <Link to={`/product/${product?.id}`} className='btn btn-primary'>View More...</Link>
                         </Card.Body>   
                      </Card>
                  </div>
                    )) :
                    <div className='fw-bolder'>Products not Found </div>
                  }
                </div>
            }  
                  {/*pagination */}
                  <div className='text-center my-3 fs-5 fw-bolder'>
                    <button onClick={navigaetPrevPage} className='btn'><FontAwesomeIcon icon={faBackward}/></button>
                    {currentPage} of {totalPages}
                    <button onClick={navigaetNextPage} className='btn'><FontAwesomeIcon icon={faForward}/></button>
                  </div>
            </div>
        </>
    )
}

export default Home