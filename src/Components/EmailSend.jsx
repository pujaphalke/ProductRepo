import axios from "axios";
import { useForm } from "react-hook-form";

// desktop-v3gg0it:8888
function EmailSend()
{
    const{register,handleSubmit,reset}=useForm();

    function sendMail(data)
    {
     axios.post(`http://desktop-v3gg0it:8888/mail/send`,data).then(res=>{
        
        console.log(res.data);
        alert("mail send.");
        
     })
    }
    return(
        <>
      <div className="section vh-100 " style={{backgroundColor:'#FFF8DC'}}>  
     <div className="container w-50 ">
        <div className="card ">
            <div className="card-body  " style={{backgroundColor:'#6495ED',borderRadius:'10px'}}>
                <h1 className="card-title text-center mb-5">Send Email</h1>
                <form onSubmit={handleSubmit(sendMail)} >
                 
                 <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="to">To:</label>
                    <input type="text" id="to" {...register("toEmail")}  className="form-control d-inline-block w-55"  />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="from">From:</label>
                    <input type="text" id="from" {...register("fromEmail")} className="form-control d-inline-block w-55" />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="sub">Subject:</label>
                    <input type="text" id="sub" {...register("subject")}  className="form-control d-inline-block w-55"  />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="msg">Message:</label>
                    <input type="text" id="msg" {...register("message")}  className="form-control d-inline-block w-55"  />
                 </div>
                 
                 <div className="d-flex justify-content-center mb-3">
                    <button type="submit" className="btn btn-success me-2">Send</button>
                 </div>

                </form>

            </div>
        </div>
     </div>
    </div> 
          
        </>
    )
}
export default EmailSend;