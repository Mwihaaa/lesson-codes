import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';
const SignUp=()=>{
    // hooks
    const [username,setUsername]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [phone,setPhone]=useState('')
    //
    const [loading,setLoading]=useState('')
    const [success,setSuccess]=useState('')
    const[error,setError]=useState('')
    // function to handle sumission of data
    const submit=async(e)=>{
        e.preventDefault()
        //update loading hook with a message
        setLoading('please wait as we upload your data')
        try {
            //put update hooks in data variables
            const data=new FormData() //new form data object
            data.append('username',username)
            data.append('email',email)
            data.append('password',password)
            data.append('phone',phone)
            //send the data to the backend api
            const response=await axios.post('http://faithtwiga.alwaysdata.net/api/signup',data)
            ///AFTER THE DATA AS BEEN POSTED RESET THE LOADING HOOK TO BE EMPTY
            setLoading('')

            //UPDATE THE SUCCESS HOOK WITH A MESSAGE
            setSuccess(response.data.success)
            //reset the input fields
            setUsername('')
            setPassword('')
            setEmail('')
            setPhone('')
          
        } catch (error) {
            //set the loading hook to be empty
            setLoading('')
            //catch the error
            setError(error.message)

            
        }
        
    }
    
    return(
        <div className='d-flex justify-content-center align-items-center'>
            <div className='p-4 border rounded w-50 text-center m-4 '>
                {loading}
                {success}
                {error}
              <h1 className='display-4'><strong>sign up page</strong></h1>
            <form onSubmit={submit}>

                <input type="text" placeholder='enter your username 'className='w-100 border rounded text-bold form-control' required 
                value={username}
                onChange={(e)=> setUsername(e.target.value)}
                /> <br />
                 {username}

                <input type="email" placeholder='enter your email' className='w-100 border rounded form-control' required  
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
                /><br /> 
                {email}

                <input type="password" placeholder='enter password' className='w-100 border rounded form-control' required
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                /> <br /> 
                {password}

                <input type="text" placeholder='enter phone number' className='w-100 border rounded form-control' required 
                value={phone}
                onChange={(e)=> setPhone(e.target.value)}
                /> <br /> 
                {phone}
                <div>
                    <button type='submit' className='bg-primary border rounded text-light'>SignUp</button> <br />
                </div>
            </form> <br />
            <p>Already have an account? <Link to={'/signin'}>SignIn</Link></p>

            </div>
        </div>
    )
}
export default SignUp;