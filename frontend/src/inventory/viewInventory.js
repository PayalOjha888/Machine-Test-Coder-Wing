import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function ViewInventory() {

    const{id}=useParams();

    const [item, setItem] = useState({
        itemName:"",
        itemPrice:"",
        remainingItems:""
    });

   useEffect(()=>{
    loaditem();
   }, []);

    const loaditem=async ()=>{
        const response = await axios.get(`http://localhost:8080/api/viewItem/${id}`);
        setItem(response.data);
    };

    return (
            <div className='container'>
                <div className='row'>
                    <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow '>
                        <h2 className='text-center m-4'>Inventory Details</h2>

                        <div className="card">
                            <div className="card-header">
                                Details of inventory id : {item.id}
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item">
                                        <b>Name: </b>
                                            {item.itemName}
                                    </li>

                                    <li className="list-group-item">
                                        <b>Price: </b>
                                         {item.itemPrice}
                                    </li>

                                    <li className="list-group-item">
                                        <b>Remaining Items: </b>
                                         {item.remainingItems}
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <Link className='btn btn-primary mt-4' to='/'>Back to Home</Link>
                    </div>
                </div>
            </div>
    )
}
