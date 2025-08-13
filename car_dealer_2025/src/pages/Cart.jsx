import React from "react"
import { Footer, Navbar } from "../components";
import { useSelector, useDispatch  } from "react-redux";
import { addCart, delCart } from "../redux/action";
import { Link } from "react-router-dom";

const Cart = () => {
    const state = useSelector((state) => state.handleCart);
    const dispatch = useDispatch();

    const EmptyCart = () => {
        return (
            <div className="container">
                <div className="row">
                    <div className="col-md-12 py-5 bg-light text-center">
                        <h4 className="p-3 display-5">Your Cart is Empty </h4>
                        <Link to="/" className="btn btn-outline-dark mx-4">
                          <i className="fa fa-arrow-left"></i> Continue Shopping
                        </Link>
                    </div>
                </div>

            </div>
        );
    };

    const addCar = (car) => {
        dispatch(addCart(car));
    };
    const removeCar = (car) => {
        dispatch(delCart(car));
    };

    const ShowCart = () => {
        let subtotal = 0;
        let shipping = 30.0;
        let totalCars = 0;
        state.map((carItem) => {
            return(subtotal += carItem.price * carItem.qty);
        });

        state.map((carItem) => {
            return (totalCars += carItem.qty);
        });
        return (
            <>
              <section className="h-100 gradient-custom">
                <div className="container py-5">
                    <div className="row d-flex justify-content-center my-4">
                        <div className="col-md-8">
                            <div className="card mb-4">
                                <div className="card-header py-3">
                                    <h5 className="mb-0">Car List</h5>
                                </div>
                                <div className="card-body">
                                    {state.map((carItem) => {
                                        return ( 
                                            <div key={carItem.id}>
                                                <div className="rom d-flex align-items-center">
                                                    <div className="col-lg-3 col-md-12">
                                                        <div
                                                        className="bg-image rounded"
                                                        data-mdb-ripple-color="light"
                                                        >
                                                          <img
                                                            src={carItem.image}
                                                            alt={carItem.title}
                                                            width={100}
                                                            height={75}
                                                            />

                                                        </div>
                                                    </div>

                                                    <div className="col-lg-5 col-md-6">
                                                        <p>
                                                            <strong>{carItem.title}</strong>
                                                        </p>

                                                    </div>

                                                    <div className="col-lg-4 col-md-6">
                                                        <div
                                                          className="d-flex mb-4"
                                                          style={{ maxWidth: "300px" }}
                                                          >
                                                            <button
                                                            className="btn px-3"
                                                            onClick={() => {
                                                                removeCar(carItem);
                                                            }}
                                                            >
                                                                <i className="fas fa-minus"></i>
                                                            </button>

                                                            <p className="mx-5">{carItem.qty}</p>

                                                            <button
                                                               className="btn px-3"
                                                               onClick={() => {
                                                                addCar(carItem);
                                                               }}
                                                            >
                                                                <i className="fasfa-plus"></i>
                                                            </button>
                                                        </div>

                                                        <p className="text-start text-md-center">
                                                            <strong>
                                                                <span className="text-muted">{carItem.qty}</span>{""}
                                                                x €{carItem.price}
                                                            </strong>
                                                        </p>
                                                    </div>
                                                </div>

                                                <hr className="my-4"/>
                                            </div>


                                        );
                                    })}

                                </div>

                            </div>

                        </div>
                        <div className="col-md-4">
                            <div className="card mb-4">
                                <div className="card-headerpy-3 bg-light">
                                    <h5 className="mb-0">Order Summary</h5>
                                </div>
                            </div> 
                            <div className="card-body">
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-itemd d-fle justify-content-between align-items-center border-0 px-0 pb-0">
                                        Cars ({totalCars})<span>€{Math.round(subtotal)}</span>
                                    </li>
                                    <li className="list-group-itemd-flex justify-content-between align-items-center px-0">
                                        shipping 
                                        <span>€{shipping}</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                                        <div>
                                            <strong>Total Amount</strong>
                                        </div>
                                        <span>
                                            <strong>€{Math.round(subtotal +shipping)}</strong>
                                        </span> 
                                    </li>
                                </ul>

                                <Link 
                                   to="/checkout"
                                   className="btn btn-dark btn-lg btn-block"
                                >
                                    Go to checkout
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>
            

              </section>
            </>
        );
    };

    return (
        <>
          <Navbar />
          <div className="container my-3 py-3">
            <h1 className="text-center">Cart</h1>
            <hr />
            {state.length > 0 ? <ShowCart/> : <EmptyCart />}

          </div>
          <Footer />
        </>
    );
};

export default Cart;