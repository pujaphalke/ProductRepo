import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom";


function EditProduct()
{
    const{register,handleSubmit,reset,setValue}=useForm();
    const {id}=useParams();
    const[viewimage, setViewimage]=useState(null);
    const navigate= useNavigate();

    function getEditData()
    {
      axios.get(`http://desktop-v3gg0it:8888/select/product/${id}`)
      .then(res=>
        {
        if(res.status==200)
        {
          for(let product in res.data)
          {
            if(product ==='productImage')
            {
             setViewimage(`data:image/jpg;base64,${res.data[product]}`)
            }
           setValue(product, res.data[product]);
          }
        }
      }).catch(error=>{
        console.error('Error fetching product:', error);
        
      })
    }

  useEffect(()=>{
    getEditData()},[]);

    function updateData(data)
    {
      const prod={
        productName: data.productName,
        productPrice: data.productPrice,
        productCategory: data.productCategory,
        isAvailable: data.isAvailable
      }
     const formdata = new FormData();

     formdata.append('id', data.id);
     formdata.append('data', JSON.stringify(prod));
     formdata.append('productImage', data.productImage[0]);
     

     axios.put(`http://desktop-v3gg0it:8888/update/product/${data.id}`,formdata)
     .then(res=>{
        if(res.status==200)
        {
          console.log(res.data);
          
         alert("product updated...!");
         navigate('/product/viewproduct');
        }
     })
    }

    return(
        <>
         <div className="section vh-100 " style={{backgroundColor:'#FFF8DC'}}>  
     <div className="container w-50 ">
        <div className="card ">
            <div className="card-body  " style={{backgroundColor:'#87abeeff',borderRadius:'10px'}}>
                <h1 className="card-title text-center mb-5">Update Product</h1>
                <form onSubmit={handleSubmit(updateData)} >
                 
                 <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="name">Product Name:</label>
                    <input type="text" id="name" {...register("productName")}  className="form-control d-inline-block w-55"  />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="price">Product Price:</label>
                    <input type="number" id="price" {...register("productPrice")} className="form-control d-inline-block w-55" />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="category">Product Category:</label>
                    <input type="text" id="category" {...register("productCategory")}  className="form-control d-inline-block w-55"  />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="image">Product Image:</label>
                    <input type="file" id="image" {...register("productImage")}  className="form-control d-inline-block w-55"  />
                 </div>
                            <img src={viewimage} alt="product" style={{width:'150px', height:'100px'}}/>
                  
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" form-check-lable fw-bold" htmlFor="isAvailable">isAvailable</label>
                    <input type="checkbox" id="isAvailable" {...register("isAvailable")}  className="form-check-input"  />
                 </div>
                 
                 <div className="d-flex justify-content-center mb-3">
                    <button type="submit" className="btn btn-success me-2">Update</button>
                 </div>

                </form>

            </div>
        </div>
     </div>
    </div> 
        
        </>
    )
}
export default EditProduct