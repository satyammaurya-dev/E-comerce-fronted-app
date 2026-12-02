
import { useParams, Link } from "react-router";

import { initialProducts } from "../Data/data";

import {
    ChevronLeft,
    Zap,
    Tag,
    ShoppingCart
} from "lucide-react";

import { useContext } from "react";

import { cartContext } from "../Context/cartContext";

import { toast, Bounce } from "react-toastify";


let ProductDetails = () => {

    let { id } = useParams();

    const { setAddToCart } = useContext(cartContext);


    // Find Product

    let product = initialProducts.find((prevData) => {
        return prevData.id === Number(id);
    });


    // Product Not Found

    if (!product) {

        return (

            <div className="w-full min-h-screen flex flex-col justify-center items-center gap-4 bg-gray-900">

                <h2 className="text-2xl font-bold">
                    Product Not Found
                </h2>

                <Link
                    to="/"
                    className="text-orange-500 hover:text-orange-600"
                >
                    Back to Store
                </Link>

            </div>

        );

    }


    // Add To Cart

    let handleClick = () => {

        toast.success("Item Added to Cart", {
            position: "top-right",
            autoClose: 1500,
            theme: "dark",
            transition: Bounce,
        });

        let newProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        };

        setAddToCart((prevData) => {

            let updatedData = prevData.find((element) => {
                return element.id === newProduct.id;
            });

            if (updatedData) {

                return prevData.map((element) => {

                    if (element.id === newProduct.id) {

                        return {
                            ...element,
                            quantity: element.quantity + 1
                        };

                    }

                    return element;

                });

            }

            return [...prevData, newProduct];

        });

    };


    return (

        <div className="w-full min-h-screen bg-gray-900 px-4 sm:px-6 lg:px-20 py-5">

            {/* Back Button */}

            <Link
                to="/"
                className="flex items-center text-gray-400 hover:text-white mb-6"
            >

                <ChevronLeft />

                Back to Store

            </Link>


            {/* Product Layout */}

            <div className="w-full flex flex-col lg:flex-row justify-center items-center lg:items-start gap-6 lg:gap-12">


                {/* Product Image */}

                <div className="w-full max-w-sm sm:max-w-md lg:w-100 lg:max-w-none h-72 sm:h-96 lg:h-100">

                    <img
                        className="w-full h-full object-contain rounded-lg"
                        src={product.image}
                        alt={product.name}
                    />

                </div>


                {/* Product Information */}

                <div className="w-full max-w-2xl lg:flex-1 min-w-0 flex flex-col justify-start gap-3 lg:mt-5">

                    <h2 className="text-2xl sm:text-3xl font-semibold">
                        {product.name}
                    </h2>

                    <p className="text-xl font-bold mt-2 text-orange-500">
                        ₹{product.price.toLocaleString("en-IN")}
                    </p>


                    {/* Overview */}

                    <div className="flex items-center gap-2 mt-3">

                        <Tag className="w-4 h-4 text-orange-500" />

                        <span className="font-bold text-lg">
                            Product Overview
                        </span>

                    </div>


                    <p className="text-sm sm:text-md text-gray-400 mt-2 leading-relaxed">
                        {product.description}
                    </p>


                    {/* Features */}

                    <div className="flex flex-col gap-3 p-4 bg-gray-800 rounded-lg border border-gray-600 text-gray-300 mt-3">

                        <h2 className="flex items-start gap-3">

                            <Zap className="w-4 h-4 shrink-0 text-orange-500 mt-1" />

                            <span>
                                High-Quality, Professional Grade Materials
                            </span>

                        </h2>

                        <h2 className="flex items-start gap-3">

                            <Zap className="w-4 h-4 shrink-0 text-orange-500 mt-1" />

                            <span>
                                Comprehensive 1-Year Manufacturer Warranty
                            </span>

                        </h2>

                        <h2 className="flex items-start gap-3">

                            <Zap className="w-4 h-4 shrink-0 text-orange-500 mt-1" />

                            <span>
                                Immediate Shipping for in-Stock Items
                            </span>

                        </h2>

                    </div>


                    {/* Add To Cart */}

                    <button
                        onClick={handleClick}
                        className="flex justify-center items-center gap-2 w-full bg-orange-600 text-white py-3 rounded-3xl mt-3 hover:bg-orange-700 cursor-pointer"
                    >

                        <ShoppingCart className="w-5 h-5" />

                        <span className="font-semibold">
                            ADD TO CART
                        </span>

                    </button>


                    {/* Continue Shopping */}

                    <Link to="/" className="w-full">

                        <button className="flex justify-center items-center w-full border border-orange-500 text-white py-3 rounded-3xl cursor-pointer">

                            <span className="font-semibold text-orange-500 text-sm hover:text-orange-700">
                                KEEP SHOPPING
                            </span>

                        </button>

                    </Link>

                </div>

            </div>

        </div>

    );

};

export default ProductDetails;