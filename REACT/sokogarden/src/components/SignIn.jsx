import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
const SignIn = () => {
    //hooks
    const [username,setUsername]=useState('')
    const [password,setPassword]=useState('')
    const [error,setError]=useState('')
    const [Loading,setLoading]=useState('')
    const [success,setSuccess]=useState('')
    const navigate=useNavigate(); // for redirection to another component from another

    //function to handle the sigin process
    const sigin=async(e)=>{ 
        e.preventDefault()
        //update the loading
        setLoading('plesae wait as we log u in')
        //error handling
        try {
            //create a new forn data object and append username and password
            const data=new FormData()
            data.append('username',username)
            data.append('password',password)
            //connect backend using our api
            const response=await axios.post('http://faithtwiga.alwaysdata.net/api/signin',data)
            //after succesful log in clear the setloadinghook 
            setLoading('')
            //check if the response has returned a user
            if (response.data.user){
                //if user found , store the details in local storage
                localStorage.setItem('user',JSON.stringify(response.data.user))// changing the user object into a string
                //redirect to(getproducts component)
                navigate('/')
            }
                else{
                    //show an error ,message
                    setError(response.data.message)
                }

            
            
        } catch (error) {
            setLoading('')
            setError(error.response.data.message)
            
        }

    }
    return (
        <div className='d-flex justify-content-center align-items-center'>
            <div className='p-4 border rounded w-50  m-4 '>
                <h1 className='display-4'><strong>sign In</strong></h1>
                
                {Loading}
                {error}


                <form onSubmit={sigin}>
                    <input type="text" placeholder='Username '
                    className=' form-control' required   
                    value={username}   
                    onChange={(e)=> setUsername(e.target.value)}

                    /> <br />
                    {username}
                    <input type="password" placeholder='Password'
                    className='form-control' required
                    value={password}
                    onChange={(e)=> setPassword(e.target.value)}
                    /> <br />
                    {password}
                    <div>
                    <button type='submit'className='bg-primary border rounded text-light W-100 form-control'>Signin</button> <br />
                    </div>
                </form>
                <p>Don't have an account? <br /> <Link to={'/signup'}>SignUp</Link></p>

            </div>
        </div>
    )
}

export default SignIn;












