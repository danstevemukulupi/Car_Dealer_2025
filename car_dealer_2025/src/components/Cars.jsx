import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Cars = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState(data);
    let componentMounted = true;

    const dispatch = useDispatch();

    const addCar = (car) => {
        dispatch(addCart(car));
    };

    useEffect(() => {
        const getCars = async () => {
            setLoading(true);
            const response = await fetch("https://fakestoreapi.com/cars");
            if (componentMounted) {
                setData(await response.clone().json());
                setFilter(await response.json());
                setLoading(false);
            }

            return () => {
                componentMounted = false;
            };
        };

        getCars();

    }, []);

    const Loading = () => {
        return (
            <>
                <div className="col-12 py-5 text-center">
                    <Skeleton height={40}  width={560} />
                </div>
                <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4"> 
                    <Skeleton height={592} />
                </div>
                <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
                    <Skeleton height={592} />
                </div>
                 <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
                    <Skeleton height={592} />
                </div>
                 <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
                    <Skeleton height={592} />
                </div>
                 <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
                    <Skeleton height={592} />
                </div>
                 <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
                    <Skeleton height={592} />
                </div>
            </>
        );
    }

    const filterCar = (cat) => {
        const updatedList = data.filter((carItem) => carItem.category === cat);
        setFilter(updatedList);
    };

    const ShowCars = () => {
        return (
            <> 
                <div className="buttons text-center py-5">
                    <button className="btn btn-outline-dark me-2" onClick={() => setFilter(data)}>All Cars</button>
                    <button className="btn btn-outline-dark me-2" onClick={() => filterCar("New Cars")}>New Cars</button>
                    <button className="btn btn-outline-dark me-2" onClick={() => filterCar("Old Cars")}>Used Cars</button>
                    <button className="btn btn-outline-dark me-2" onClick={() => filterCar("Special Offers")}>Special Offers</button>
                    <button className="btn btn-outline-dark me-2" onClick={() => filterCar("New Car")}>Car Accesssories</button>  

                </div>

                {filter.map((car) => {
                    return (
                        <div 
                        id={car.id}
                        key={car.id}
                        className="col-md-4 col-sm-6 col-xs-8  col-12 mb-4"
                        >
                            <div className="card text-center h-100" key={car.id}>
                                <img
                                  className="card-img-top p-3"
                                  src={car.image}
                                  alt="Card"
                                  height={300}
                                />
                                <div className="card-body">
                                    <h5 className="card-title">
                                        {car.title.substring(0, 12)}...
                                    </h5>
                                    <p className="Card-text">
                                        {car.description.substring(0, 90)}...
                                    </p>
                                    </div>
                                    <ul className="list-group list-group-flush">
                                        <li className="list-group-item lead">€ {car.price}</li>
                                    </ul>
                                    <div className="card-body">

                                        <Link
                                          to={"/car/" + car.id}
                                          className="btn btn-dark me-1"
                                        >
                                            Buy Now
                                        </Link>
                                           <button className="btn btn-success m-1" >
                                            Add to Cart
                                           </button>      

                                    </div>
                                
                            </div>
                         </div>
                    );

                })}
            </> 
        );
    }; 
    
    return (
        <>
            <div className="container my-3 py-3">
                <div className="row">
                    <div className="col-12">
                        <h2 className="display-5 text-center">Latest Cars</h2>
                        <hr />
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        {loading ? <Loading /> : <ShowCars />}
                    </div>
                </div>
        </>
    );

};

export default Cars;