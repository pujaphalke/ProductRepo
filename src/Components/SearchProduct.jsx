import axios from "axios";
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom";



function SearchProduct()
{
    const{register,handleSubmit,reset}=useForm();
    const navigate=useNavigate();

    function searchProduct(data)
    {
      navigate(`/product/viewsearchproduct/${data.id}`);
    }
    return(
        <>
        <div className="section vh-100 " style={{backgroundColor:'#FFF8DC'}}>  
     <div className="container w-50 ">
        <div className="card ">
            <div className="card-body  " style={{backgroundColor:'#6495ED',borderRadius:'10px'}}>
                <h1 className="card-title text-center mb-5">Search Product</h1>
                <form onSubmit={handleSubmit(searchProduct)} >
                 
                 <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="pid">Product Id:</label>
                    <input type="text" id="pid" {...register("id")}  className="form-control d-inline-block w-55"  />
                 </div>

                  <div className="d-flex justify-content-center mb-3">
                    <button type="submit" className="btn btn-success me-2">Search</button>
                 </div>
                  </form>
            </div>
        </div>
    </div>
    </div>
                
        </>
    )
}
export default SearchProduct