
import { Link } from "react-router";

import { ChevronLeft, Minus, Plus, X, Zap, IndianRupee } from "lucide-react";

import { useContext } from "react";

import { cartContext } from "../Context/cartContext";


let Cart = () => {

    const { addToCart, setAddToCart } = useContext(cartContext);


    // Increase Quantity

    let handleIncrease = (id) => {

        setAddToCart((prevData) => {

            return prevData.map((product) => {

                if (product.id === id) {

                    return {
                        ...product,
                        quantity: product.quantity + 1
                    };

                }

                return product;

            });

        });

    };


    // Decrease Quantity

    let handleDecrease = (id) => {

        setAddToCart((prevData) => {

            return prevData.map((product) => {

                if (product.id === id) {

                    return {
                        ...product,
                        quantity: Math.max(1, product.quantity - 1)
                    };

                }

                return product;

            });

        });

    };


    // Delete Product

    let handleDelete = (id) => {

        setAddToCart((prevData) => {

            return prevData.filter((product) => {
                return product.id !== id;
            });

        });

    };


    // Grand Total

    let grandTotal = addToCart.reduce((total, product) => {

        return total + (product.price * product.quantity);

    }, 0);


    return (

        <div className="w-full min-h-screen bg-gray-950 px-4 sm:px-6 lg:px-20 py-5">


            {/* Back To Store */}

            <Link
                to="/"
                className="flex items-center text-gray-400 hover:text-white"
            >

                <ChevronLeft />

                Back to Store

            </Link>


            {/* Cart Heading */}

            <div className="my-5">

                {addToCart.length > 0 && (

                    <span className="font-bold text-xl sm:text-2xl">
                        Shopping Cart ({addToCart.reduce((total, item) => total + item.quantity, 0)})
                    </span>

                )}

            </div>


            {/* Main Layout */}

            <div className="flex flex-col lg:flex-row justify-center items-start gap-5">


                {/* Cart Items */}

                <div className="w-full lg:flex-1 min-w-0 flex flex-col">


                    {addToCart.length > 0 ? (

                        addToCart.map((prevData) => (

                            <div
                                key={prevData.id}
                                className="w-full flex flex-col sm:flex-row sm:items-center bg-gray-900 p-4 gap-4 border border-gray-800 rounded-lg my-2"
                            >


                                {/* Image */}

                                <div className="shrink-0">

                                    <Link to={`/products/${prevData.id}`}>

                                        <img
                                            src={prevData.image}
                                            alt={prevData.name}
                                            className="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-lg"
                                        />

                                    </Link>

                                </div>


                                {/* Product Details */}

                                <div className="flex-1 min-w-0">

                                    <span className="text-base sm:text-lg font-bold ">
                                        {prevData.name}
                                    </span>

                                    <p className="text-md font-bold mt-2 text-orange-500">
                                        ₹{prevData.price.toLocaleString("en-IN")}
                                    </p>

                                </div>


                                {/* Quantity + Total + Delete */}

                                <div className="flex flex-wrap items-center gap-3 sm:gap-4">


                                    {/* Quantity */}

                                    <div className="flex flex-row items-center gap-4 bg-gray-800 border border-gray-700 px-3 py-2 rounded-3xl">

                                        <Minus
                                            onClick={() => handleDecrease(prevData.id)}
                                            className="w-4 h-4 cursor-pointer"
                                        />

                                        <span>
                                            {prevData.quantity}
                                        </span>

                                        <Plus
                                            onClick={() => handleIncrease(prevData.id)}
                                            className="w-4 h-4 cursor-pointer"
                                        />

                                    </div>


                                    {/* Total Price */}

                                    <p className="text-md font-bold text-orange-300">
                                        ₹{(prevData.price * prevData.quantity).toLocaleString("en-IN")}
                                    </p>


                                    {/* Delete */}

                                    <button
                                        onClick={() => handleDelete(prevData.id)}
                                        className="bg-gray-900 p-2 flex justify-center items-center rounded-lg text-orange-500 border border-orange-900 hover:bg-gray-800"
                                        aria-label="Remove product"
                                    >

                                        <X className="w-4 h-4" />

                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="w-full min-h-80 flex flex-col justify-center items-center gap-5">

                            <span className="text-xl sm:text-2xl font-bold text-gray-300">
                                Your Cart Is Empty
                            </span>

                            <Link
                                to="/"
                                className="bg-orange-600 px-6 py-2 rounded-3xl hover:bg-orange-700"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                    )}

                </div>


                {/* Order Summary */}

                {addToCart.length > 0 && (

                    <div className="w-full lg:w-96 shrink-0 min-h-80 border-l-2 border-l-orange-600 bg-gray-900 border border-gray-800 rounded-3xl p-4 sm:p-6">


                        <div className="h-15 flex gap-2 items-center">

                            <IndianRupee className="text-orange-500" />

                            <span className="text-xl sm:text-2xl font-bold">
                                Order Total
                            </span>

                        </div>


                        <hr className="border-gray-700 mb-3" />


                        <div className="flex justify-between mb-4">

                            <span className="text-gray-500">
                                Subtotal:
                            </span>

                            <p className="font-bold">
                                ₹{grandTotal.toLocaleString("en-IN")}
                            </p>

                        </div>


                        <div className="flex justify-between mb-4">

                            <span className="text-gray-500">
                                Shipping (Express)
                            </span>

                            <span className="font-bold text-green-400">
                                Free
                            </span>

                        </div>


                        <hr className="border-gray-700 mb-4" />


                        <div className="flex justify-between gap-2 mb-6">

                            <span className="font-bold text-lg sm:text-xl">
                                Estimated Total:
                            </span>

                            <span className="font-bold text-lg sm:text-xl text-orange-500">
                                ₹{grandTotal.toLocaleString("en-IN")}
                            </span>

                        </div>


                        {/* Checkout */}

                        <Link to="/checkout">

                            <button className="flex justify-center items-center gap-2 w-full bg-orange-600 text-white py-3 rounded-3xl hover:bg-orange-700 cursor-pointer">

                                <Zap className="w-5 h-5" />

                                <span className="font-bold">
                                    PROCEED SECURELY
                                </span>

                            </button>

                        </Link>

                    </div>

                )}

            </div>

        </div>

    );

};

export default Cart;