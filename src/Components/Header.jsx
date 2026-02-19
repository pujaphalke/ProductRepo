import { Link } from "react-router-dom"


function Header()
{
    return(
        <>
        <div classNameName="bg-info d-flex justify-content-between p-3">
            <h1 classNameName="text-danger">ProductMs</h1>
            <div>
                <Link classNameName="fw-bold fs-4 text-dark me-3" to={'home'}>Home</Link>
                 <Link classNameName="fw-bold fs-4 text-dark me-3" to={'product'}>Product</Link>
                  <Link classNameName="fw-bold fs-4 text-dark me-3" to={'login'}>Login</Link>
            </div>
        </div>
        
        </>
    )
}
export default Header
