import axios from 'axios';
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
const MpesaPayment=()=>{
    //receive the product object sent from getproduct
    const {product}=useLocation().state ||{} //empty object to avaoid error incase of no data
    const[phone,setPhone]=useState('')
    const[message,setMessage]=useState('')
    const submit=async(e)=>{
        e.preventDefault()
        setMessage('please wait')
        try {
            //formdata
            const data=new FormData()
            data.append('phone',phone)//from statte variable
            data.append('amount',product.product_cost)//cots from the received object from getproducts
            //connect to backend api
            const response = await axios.post('http://faithtwiga.alwaysdata.net/api/mpesa_payment',data)
            //update set message
            setMessage(response.data.message)
        } catch (error) {
            setMessage(error.message)
            
        }
    }
    ///image url
    const image_url = 'https://faithtwiga.alwaysdata.net/static/images/'
    
    return(
       
            <div className='d-flex justify-content-center align-items-center'>
                {message}
                <div className='p-4 border rounded w-50  m-4'>
                    <h1  className='text-bold text text-center text-success'>LIPA NA MPESA</h1>
                    <form onSubmit={submit}>
                        <img src={image_url +product.product_photo} alt="product" className='img-fluid mb-2 product_img'/>
                       <p> <strong>Product:</strong>{product.product_name}</p>
                        <p> <strong>Price:</strong>{product.product_cost}</p>
                        <input type="text" placeholder='Enter Phone Number,254' className='form-control'
                        required
                        onChange={(e)=>setPhone(e.target.value)}/> 
                        <br />
                        <button type='Submit' className='btn btn-success w-100'>Pay Now</button>
                    </form>
                </div>
            </div>
       
    )
}
export default MpesaPayment;
