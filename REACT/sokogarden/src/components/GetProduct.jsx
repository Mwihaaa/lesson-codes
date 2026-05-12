import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {Link, useNavigate } from 'react-router-dom';
const GetProducts = () => {
    //hooks
    const [products, setProducts] = useState([])
    const navigate = useNavigate();
    //default empty arra instead of string
    const [loading, setLoading] = useState('')
    const [error, setError] = useState('')
    const image_url = 'https://faithtwiga.alwaysdata.net/static/images/'



    const getproducts = async () => {
        setLoading('please wait')
        try {
            //connect to backend
            const response = await axios.get('https://faithtwiga.alwaysdata.net/api/get_product_details')
            console.log(response)
            //update products hook with data from api
            setProducts(response.data)
            //after the data arrives(from the backend set the loading hook yo be empty)
            setLoading('')
        } catch (error) {
            setLoading('')
            setError('something went wrong')

        }

    }
    //prent too many re-renders(running too much)
    useEffect(() => {
        getproducts()

    }, [])//empty dependancy array ensures this runs only once when the component mounts

    return (
        <div className='row'>
            <h3 className="display-4 mt-3"> Available Products</h3>
            {loading}
            {error}
            {/* map all the products and display them (loop) */}
            {products.map((product) => (

                <div className='col-md-3 justify-content-center mb-4 d-flex'>
                    <div className="card shadow">
                        <img src={image_url + product.product_photo} alt="images" className='product_img' />
                        {/* card body with dummy text */}
                        <div className="card-body">
                            <h5 className="mt-2">{product.product_name}</h5>
                            <p className="text-muted">{product.product_description}</p>
                            <b className="text-warning">{product.product_cost}</b> <br />
                            <button className="btn btn-dark text-light" onClick={() =>navigate ('/mpesapayment',{state:{product}})}> purchase now</button>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    )
}
export default GetProducts;