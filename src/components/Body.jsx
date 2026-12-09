
import { Outlet } from 'react-router-dom'
import {Footer, Navbar} from '../components'


function Body() {
  return (
    <div>
        <Navbar />
        <div className='min-h-screen'>

        <Outlet /> 
        </div>
        <Footer />
    </div>
  )
}

export default Body