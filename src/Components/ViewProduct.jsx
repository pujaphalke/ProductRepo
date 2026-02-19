import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";


function ViewProduct()
{
    const [product, setProduct]=useState([]);

    function showProduct()
    {
        axios.get("http://desktop-v3gg0it:8888/select/product").then(res=>{
            if(res.status==200)
            {
                setProduct(res.data);
            }
        }).catch(error=>{
            console.log(error);
        })
    }
   
    useEffect(showProduct,[]);

    function deleteData(id)
    {
     axios.delete(`http://desktop-v3gg0it:8888/delete/product/${id}`).then(res=>{
        if(res.status==200)
        {
         alert("product Deleted succesfully...!");
         showProduct();
        }
     })
    }

    return(
        <>
         <div className="container w-75">
         <div className="card ">
            <div className="cardbody" style={{backgroundColor:'#b3c5e9ff',borderRadius:'10px'}}>
             <div className="d-flex justify-content-center text-center">
                <table className="table table-bordered rounded mx-5 my-2 w-75">
                <thead>
                    <tr>
                      <th>Id</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Category</th>
                      <th>IsAvailable</th>
                      <th>Image</th>
                      <th colSpan={2}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    product.map((p,index)=>{
                        return <tr key={index}>
                    <td>{p.id}</td>
                    <td>{p.productName}</td>
                    <td>{p.productPrice}</td>
                    <td>{p.productCategory}</td>
                    <td><input type="checkbox"  defaultChecked={p.isAvailable}/></td>
                    <td><img src={`data:image/jpg;base64,${p.productImage}`} alt={p.productName} style={{width:'150px',height:'100px'}}></img></td>
                    <td><button className="btn btn-danger" onClick={()=>deleteData(p.id)}> <i className="bi bi-trash"></i> </button> </td>
                    <td><Link className="btn btn-info" to={`/product/editproduct/${p.id}`}>edit</Link></td>
                        </tr>
                    })
                    }
                </tbody>
                 </table>

                 </div>
                </div>
             </div>
          </div>
        </>
    )
}
export default ViewProduct