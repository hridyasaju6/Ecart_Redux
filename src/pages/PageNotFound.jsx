import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <div style={{height:'80vh'}} className='d-flex justify-content-center align-items-center flex-column'>
      <img className='w-25' src="https://external-preview.redd.it/right-or-wrong-redirect-404-pages-to-the-homepage-v0-mpozTsXk3-xMz3Kr5vKnNEp_9SXpGPCx2_kU0pOVu9g.jpg?auto=webp&s=abd5e93480aa5bace75237db4d899a13174dc585" alt="Page not Found" />
      <Link to={'/'} className='btn btn-dark'>Back to Home</Link>
    </div>
  )
}

export default PageNotFound