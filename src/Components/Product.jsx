import { Link, Route, Routes } from "react-router-dom"
import AddProduct from "./AddProduct"
import ViewProduct from "./ViewProduct"
import SearchProduct from "./SearchProduct"
import ViewSearchProduct from "./ViewSearchProduct"
import EmailSend from "./EmailSend"
import EditProduct from "./EditProduct"


function Product()
{
    return(
        <>
        <div className="bg-info-subtle d-flex justify-content-center p-2 ">
            <Link className="btn btn-warning me-5" to={'/product/addproduct'}>AddProduct</Link>
            <Link className="btn btn-warning me-5" to={'/product/viewproduct'}>ViewProducts</Link>
            <Link className="btn btn-warning me-5" to={'/product/searchproduct'}>SearchProduct</Link>
        </div>

        <Routes>
            <Route path="addproduct" element={<AddProduct></AddProduct>}></Route>
            <Route path="viewproduct" element={<ViewProduct/>}></Route>
             <Route path="searchproduct" element={<SearchProduct/>}></Route>
             <Route path="viewsearchproduct/:id" element={<ViewSearchProduct></ViewSearchProduct>}></Route>
             <Route path='mailsend' element={<EmailSend></EmailSend>}></Route>
             <Route path='editproduct/:id' element={<EditProduct></EditProduct>}></Route>
        </Routes>
        </>
    )
}
export default Product

