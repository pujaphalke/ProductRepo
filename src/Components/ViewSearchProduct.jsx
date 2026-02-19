import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";


function ViewSearchProduct()
{
    const[p, setP]=useState({});
    const obj=useParams();

    function showProduct()
    {
        axios.get(`http://desktop-v3gg0it:8888/select/product/${obj.id}`)
        .then(res=>{
            if(res.status==200)
            {
             console.log(res.data);
             setP(res.data);
            }
        }).catch(error=>{
            console.log(error);
         })
    }

    useEffect(()=>{
        showProduct()},[]);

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
                    <tr>
                    <td>{p.id}</td>
                    <td>{p.productName}</td>
                    <td>{p.productPrice}</td>
                    <td>{p.productCategory}</td>
                    <td><input type="checkbox"  defaultChecked={p.isAvailable}/></td>
                    <td><img src={`data:image/jpg;base64,${p.productImage}`} alt={p.productName} style={{width:'150px',height:'100px'}}></img></td>
                    <td><Link className="btn btn-success" to={'/product/mailsend'}>Send Email</Link></td>
                    </tr>
                    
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
export default ViewSearchProduct;