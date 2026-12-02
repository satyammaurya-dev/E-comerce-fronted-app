
import { ToastContainer, toast, Bounce } from "react-toastify";

import SearchBar from "../Components/searchBar";
import Category from "../Components/category";

import { initialProducts } from "../Data/data";

import { useSearchParams, Link } from "react-router";

import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

import { ShoppingCart } from "lucide-react";

import { useContext } from "react";
import { cartContext } from "../Context/cartContext";


let Products = () => {

    let [searchParams] = useSearchParams();

    let { setAddToCart } = useContext(cartContext);

    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "All";


    // Product Filtering

    const filteredProducts = initialProducts.filter((product) => {

        const matchesSearch =
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            String(product.price).includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;

    });


    // Add To Cart

    let handleClick = (id, name, price, image) => {

        toast.success("Item Added to Cart", {
            position: "top-right",
            autoClose: 1500,
            theme: "dark",
            transition: Bounce,
        });

        let product = {
            id,
            name,
            price,
            image,
            quantity: 1
        };

        setAddToCart((prevData) => {

            let updatedData = prevData.find((element) => {
                return element.id === product.id;
            });

            if (updatedData) {

                return prevData.map((element) => {

                    if (element.id === product.id) {

                        return {
                            ...element,
                            quantity: element.quantity + 1
                        };

                    }

                    return element;

                });

            }

            return [...prevData, product];

        });

    };


    return (

        <div className="w-full">

            {/* Search */}

            <SearchBar />

            {/* Category */}

            <Category />


            {/* Heading */}

            <div className="px-4 sm:px-6 lg:px-20 mb-6">

                <h2 className="text-lg sm:text-xl font-bold">

                    {search || category !== "All"
                        ? `Products (${filteredProducts.length} items)`
                        : `Featured Gear (${initialProducts.length} items)`
                    }

                </h2>

            </div>


            {/* Products Grid */}

            {filteredProducts.length > 0 ? (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 px-4 sm:px-6 lg:px-20 mb-10">

                    {filteredProducts.map((prevData) => (

                        <div
                            key={prevData.id}
                            className="bg-gray-900 w-full min-w-0 border border-gray-700 rounded-xl p-4 flex flex-col hover:border-orange-600 transition-colors"
                        >

                            <Link to={`/products/${prevData.id}`}>

                                <div className="w-full h-48">

                                    <img
                                        src={prevData.image}
                                        alt={prevData.name}
                                        className="w-full h-full object-contain"
                                    />

                                </div>

                                <h2 className="text-base sm:text-lg font-semibold mt-3 line-clamp-2">
                                    {prevData.name}
                                </h2>

                                <p className="text-sm text-gray-400 mt-2 line-clamp-3">
                                    {prevData.description}
                                </p>

                                <p className="text-sm mt-2 text-gray-300">
                                    {prevData.category}
                                </p>

                                <p className="text-lg font-bold mt-2 text-orange-500">
                                    ₹{prevData.price.toLocaleString("en-IN")}
                                </p>

                            </Link>


                            {/* Add To Cart */}

                            <button
                                onClick={() => handleClick(
                                    prevData.id,
                                    prevData.name,
                                    prevData.price,
                                    prevData.image
                                )}
                                className="flex justify-center items-center gap-2 w-full bg-orange-600 text-white py-2 rounded-3xl mt-3 hover:bg-orange-700 cursor-pointer"
                            >

                                <ShoppingCart className="w-5 h-5" />

                                <span className="font-semibold text-sm">
                                    ADD TO CART
                                </span>

                            </button>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="w-full px-4 sm:px-6 lg:px-20">

                    <Stack sx={{ width: "100%" }} spacing={2}>

                        <Alert severity="error">
                            Product Not Found
                        </Alert>

                    </Stack>

                </div>

            )}

        </div>

    );

};

export default Products;