import axios from 'axios'
import React, { useState } from 'react'
const AddProducts = () => {
    //hooks
    const[Product,setProduct]=useState('')
    const[describeproduct,setDescribeproduct]=useState('')
    const[productcost,setProductcost]=useState('')
    const[loading,setLoading]=useState('')
    const[error,setError]=useState('')
    const[success,setSuccess]=useState('')
    const[choosefile,setChoosefile]=useState('')

    const submit=async(e)=>{
        e.preventDefault()
        setLoading('please wait as we addproducts')
        try {
            const data=new FormData()
            data.append('product_name',Product)
            data.append('product_description',describeproduct)
            data.append('product_cost',productcost)
            data.append('product_photo',choosefile)
            
            const response=await axios.post("http://faithtwiga.alwaysdata.net/api/add_product",data)
            //reseting loading hook to be empty after submission
            setLoading('')
            //updating the success with a message
            setSuccess(response.data.message)
            //reset fields
            setProduct('')
            setDescribeproduct('')
            setProductcost('')

        } catch (error) {
            setLoading('')
            setError(error.message)
            
            
        }
    }
    return (

        <div className='d-flex justify-content-center align-items-center'>
            <div className='p-4 border rounded w-50  m-4 '>
                <h2>upload Products</h2>
                {loading}
                {error}
                {success}
                

                <form onSubmit={submit}>
                    <input type="text" placeholder='Enter product name'
                        className=' form-control' required 
                        value={Product}
                        onChange={(e)=> setProduct(e.target.value)}
                        /> <br />
                        {Product}

                    <textarea name="" id="" placeholder='Describe your product ' className='form-control' required
                    value={describeproduct}
                    onChange={(e)=> setDescribeproduct(e.target.value)}
                    ></textarea>  <br />
                    {describeproduct}

                    <input type="text" placeholder='Enter Product Cost'
                        className='form-control' required
                        value={productcost}
                        onChange={(e)=>setProductcost(e.target.value)}
                        /> <br />
                        {productcost}

                    <h5 className='text-bold'>Browse/upload product image</h5>
                    <input type="file" className='form-control' required
                    accept='image/*'
                    onChange={(e)=>setChoosefile(e.target.files[0])}
                    />
                    
                    
                    <button type='submit' className='form-control'></button>
                    <button type='submit' className='bg-primary border rounded text-light W-100 form-control'>Upload Product</button> <br />

                </form>

            </div>
        </div>
    )
}
export default AddProducts;