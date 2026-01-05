import axios from 'axios';
import React, { useEffect, useState } from 'react'
import {Link, useNavigate, useParams } from 'react-router-dom';

export default function UpdateInventory() {

    const {id} = useParams();

    let navigate = useNavigate();

    const [item, setItem] = useState({
        itemName: '',
        itemPrice: '',
        remainingItems: '' 
    });

    useEffect(()=>{
        loaditem();
    }, []);

    const{itemName, itemPrice, remainingItems} = item

    const onInputChange=(e)=>{
        setItem({...item, [e.target.name]:e.target.value});
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        await axios.put(`http://localhost:8080/api/updateItem/${id}`, item);
        navigate("/");
    };

    const loaditem = async ()=>{
        const result =await axios.get(`http://localhost:8080/api/viewItem/${id}`);
        setItem(result.data);
    }

  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow '>
                <h2 className='text-center m-4'>Edit the inventory details</h2>

                <form onSubmit={(e)=>onSubmit(e)}>

                <div className='mb-3'>
                    <label htmlFor='Name' className='form-label'>Name</label>
                    <input 
                    type={'text'} 
                    className='form-control' 
                    placeholder='Enter the inventory name' 
                    name='itemName' 
                    value={itemName}
                    onChange={(e)=>onInputChange(e)}
                    /> 
                </div>

                <div className='mb-3'>
                    <label htmlFor='Price' className='form-label'>Price</label>
                    <input 
                    type={'text'} 
                    className='form-control' 
                    placeholder='Enter the inventory price' 
                    name='itemPrice' 
                    value={itemPrice}
                    onChange={(e)=>onInputChange(e)}
                    /> 
                </div>

                <div className='mb-3'>
                    <label htmlFor='Left' className='form-label'>Remaining Quantity</label>
                    <input 
                    type={'text'} 
                    className='form-control' 
                    placeholder='Enter the remaining quantity' 
                    name='remainingItems' 
                    value={remainingItems}
                    onChange={(e)=>onInputChange(e)}
                    /> 
                </div>

                <button type='submit' className='btn btn-outline-primary' >Submit</button>
                <Link type='submit' className='btn btn-danger mx-2' to={"/"}>Cancel</Link>

                </form>
            </div>
        </div>
    </div>
  )
}
