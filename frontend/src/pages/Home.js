import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link, useParams } from 'react-router-dom';
export default function Home() {

    const [items, setItems] = useState([]);

    const { id } = useParams();

    useEffect(() => {
        loaditems();
    }, []);
    //empty array inside useEffect hook will let load the data only once 

    const loaditems = async () => {
        const result = await axios.get("http://localhost:8080/api/viewAll");
        console.log(result.data);
        setItems(result.data);
    };

    const deleteItem = async (id) => {
        await axios.delete(`http://localhost:8080/api/deleteItem/${id}`);
        loaditems();
    };


    return (
        <div className='container'>

            <div className='py-4'>

                <table className="table table-hover border shadow">
                    <thead>
                        <tr>
                            <th scope="col">S.no.</th>
                            <th scope="col">Inventory Name</th>
                            <th scope="col">Inventory Price</th>
                            <th scope="col">Remaining Quantity</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        { items.map((item, index) => (
                            <tr key={item.id}>
                                <th scope="row">{index+1}</th>
                                <td>{item.itemName}</td>
                                <td>{item.itemPrice}</td>
                                <td>{item.remainingItems}</td>
                                <td>
                                    <Link className="btn btn-primary mx-2" to={ `/viewItem/${item.id}`}>View</Link>
                                    <Link className="btn btn-outline-primary mx-2" to={ `/updateItem/${item.id}`}>Edit</Link>
                                    <button className="btn btn-danger mx-2" onClick={ () => deleteItem(item.id)}>Delete</button>
                                </td>
                            </tr>
                        )) }
                    </tbody>

                </table>
            </div>

        </div>
    )
}
