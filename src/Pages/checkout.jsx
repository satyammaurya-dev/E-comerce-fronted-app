
import { Link, useNavigate } from "react-router";

import { ChevronLeft, Zap, MapPin, IndianRupee, Package } from "lucide-react";

import { useContext } from "react";

import { cartContext } from "../Context/cartContext";

import * as Yup from "yup";

import { useFormik } from "formik";


let Checkout = () => {

    const { addToCart } = useContext(cartContext);

    let navigate = useNavigate();


    // Validation Schema

    const validationSchema = Yup.object({

        name: Yup.string()
            .trim()
            .min(3, "Name must be at least 3 characters")
            .max(50, "Name cannot exceed 50 characters")
            .required("Name is required"),

        address: Yup.string()
            .trim()
            .min(10, "Address must be at least 10 characters")
            .required("Address is required"),

        city: Yup.string()
            .trim()
            .required("City is required"),

        zipcode: Yup.string()
            .matches(/^[0-9]{6}$/, "Zipcode must be exactly 6 digits")
            .required("Zipcode is required")

    });


    // Formik

    const formik = useFormik({

        initialValues: {
            name: "",
            address: "",
            city: "",
            zipcode: ""
        },

        validationSchema: validationSchema,

        onSubmit: (values) => {

            navigate("/confirm", {
                state: values
            });

        }

    });


    // Grand Total

    let grandTotal = addToCart.reduce((total, product) => {

        return total + (product.price * product.quantity);

    }, 0);


    // Empty Cart

    if (addToCart.length === 0) {

        return (

            <div className="w-full min-h-screen bg-gray-950 flex flex-col justify-center items-center gap-5 px-4">

                <h2 className="text-xl sm:text-2xl font-bold">
                    Your Cart Is Empty
                </h2>

                <Link
                    to="/"
                    className="bg-orange-600 px-6 py-3 rounded-3xl"
                >
                    Continue Shopping
                </Link>

            </div>

        );

    }


    return (

        <div className="w-full min-h-screen bg-gray-950 px-4 sm:px-6 lg:px-20 py-5">


            {/* Back To Cart */}

            <Link
                to="/cart"
                className="flex items-center text-gray-400 hover:text-white"
            >

                <ChevronLeft />

                Back to Cart

            </Link>


            {/* Main Layout */}

            <div className="flex flex-col lg:flex-row justify-center items-start gap-5">


                {/* Shipping Information */}

                <div className="w-full lg:flex-1 min-w-0 border border-gray-700 flex flex-col p-4 sm:p-6 bg-gray-900 mt-4 rounded-2xl">


                    <div className="flex justify-start gap-2 items-center">

                        <MapPin className="text-orange-500 w-5 h-5" />

                        <span className="text-lg sm:text-xl text-orange-500 font-bold">
                            Shipping Information
                        </span>

                    </div>


                    <hr className="border-gray-700 mb-4 mt-3" />


                    {/* Form */}

                    <form
                        onSubmit={formik.handleSubmit}
                        className="flex flex-col w-full"
                    >


                        {/* Name */}

                        <div className="mb-4 w-full">

                            <label htmlFor="name">
                                Name
                            </label>

                            <input
                                className="mt-1 text-gray-300 bg-gray-800 w-full h-11 rounded-lg px-3 border focus:outline-none border-gray-600"
                                type="text"
                                id="name"
                                name="name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />

                            {formik.touched.name && formik.errors.name && (

                                <p className="text-red-500 text-sm mt-1">
                                    {formik.errors.name}
                                </p>

                            )}

                        </div>


                        {/* Address */}

                        <div className="mb-4 w-full">

                            <label htmlFor="address">
                                Address
                            </label>

                            <input
                                className="mt-1 text-gray-300 bg-gray-800 w-full h-11 rounded-lg px-3 border focus:outline-none border-gray-600"
                                type="text"
                                id="address"
                                name="address"
                                value={formik.values.address}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />

                            {formik.touched.address && formik.errors.address && (

                                <p className="text-red-500 text-sm mt-1">
                                    {formik.errors.address}
                                </p>

                            )}

                        </div>


                        {/* City */}

                        <div className="mb-4 w-full">

                            <label htmlFor="city">
                                City
                            </label>

                            <input
                                className="mt-1 text-gray-300 bg-gray-800 w-full h-11 rounded-lg px-3 border focus:outline-none border-gray-600"
                                type="text"
                                id="city"
                                name="city"
                                value={formik.values.city}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />

                            {formik.touched.city && formik.errors.city && (

                                <p className="text-red-500 text-sm mt-1">
                                    {formik.errors.city}
                                </p>

                            )}

                        </div>


                        {/* Zipcode */}

                        <div className="mb-4 w-full">

                            <label htmlFor="zipcode">
                                Zipcode
                            </label>

                            <input
                                className="mt-1 text-gray-300 bg-gray-800 w-full h-11 rounded-lg px-3 border focus:outline-none border-gray-600"
                                type="text"
                                inputMode="numeric"
                                maxLength={6}
                                id="zipcode"
                                name="zipcode"
                                value={formik.values.zipcode}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />

                            {formik.touched.zipcode && formik.errors.zipcode && (

                                <p className="text-red-500 text-sm mt-1">
                                    {formik.errors.zipcode}
                                </p>

                            )}

                        </div>


                        {/* Submit Button */}

                        <button
                            type="submit"
                            className="flex justify-center items-center gap-2 w-full bg-orange-600 text-white py-3 rounded-3xl mt-3 hover:bg-orange-700 cursor-pointer"
                        >

                            <IndianRupee className="h-4 w-4" />

                            <span className="font-bold text-sm sm:text-base">
                                PAY AND CONFIRM ORDER ({grandTotal.toLocaleString("en-IN")})
                            </span>

                        </button>


                    </form>

                </div>


                {/* Order Summary */}

                <div className="w-full lg:w-96 shrink-0 mt-4 flex flex-col bg-gray-900 border-l-2 border-l-orange-600 border border-gray-700 rounded-2xl p-4 sm:p-6">


                    <div className="min-h-15 flex gap-2 items-center">

                        <Package className="text-orange-500" />

                        <span className="text-xl sm:text-2xl font-bold">
                            Summary
                        </span>

                    </div>


                    <hr className="border-gray-700 mb-3" />


                    {/* Products */}

                    {addToCart.map((prevData) => (

                        <div
                            key={prevData.id}
                            className="flex justify-between items-start gap-3 p-2"
                        >

                            <span className="text-gray-400 text-sm">
                                {prevData.name} × {prevData.quantity}
                            </span>

                            <p className="text-sm font-bold text-orange-300 shrink-0">
                                ₹{(prevData.price * prevData.quantity).toLocaleString("en-IN")}
                            </p>

                        </div>

                    ))}


                    <hr className="border-gray-700 my-3" />


                    <div className="flex justify-between mt-2">

                        <span className="text-gray-500">
                            Subtotal:
                        </span>

                        <p className="font-bold">
                            ₹{grandTotal.toLocaleString("en-IN")}
                        </p>

                    </div>


                    <div className="flex justify-between mt-4">

                        <span className="text-gray-500">
                            Shipping (Express)
                        </span>

                        <span className="font-bold text-green-400">
                            Free
                        </span>

                    </div>


                    <hr className="border-gray-700 my-4" />


                    <div className="flex justify-between gap-2">

                        <span className="font-bold text-lg">
                            Estimated Total:
                        </span>

                        <span className="font-bold text-lg text-orange-500">
                            ₹{grandTotal.toLocaleString("en-IN")}
                        </span>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Checkout;