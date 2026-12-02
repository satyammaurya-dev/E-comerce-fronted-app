
import { useLocation, useNavigate } from "react-router";

import { CircleCheckBig } from "lucide-react";


let Confirmation = () => {

    let location = useLocation();

    let data = location.state;

    let navigate = useNavigate();


    let handleClick = () => {
        navigate("/");
    };


    // Direct URL Access Protection

    if (!data) {

        return (

            <div className="w-full min-h-screen flex flex-col justify-center items-center gap-5 bg-gray-900 px-4">

                <h2 className="text-xl sm:text-2xl font-bold">
                    No Order Information Found
                </h2>

                <button
                    onClick={handleClick}
                    className="bg-orange-600 px-6 py-3 rounded-3xl"
                >
                    Continue Shopping
                </button>

            </div>

        );

    }


    return (

        <div className="flex justify-center items-center bg-gray-950 min-h-screen px-4 py-10">


            {/* Confirmation Card */}

            <div className="w-full max-w-xl h-auto border-2 border-green-700 rounded-2xl p-5 sm:p-8 lg:p-10 flex flex-col justify-center items-center gap-5 bg-gray-900">


                {/* Success Icon */}

                <div className="flex justify-center items-center">

                    <CircleCheckBig className="h-12 w-12 sm:h-16 sm:w-16 text-green-400" />

                </div>


                {/* Heading */}

                <div className="flex justify-center items-center">

                    <span className="font-bold text-xl sm:text-2xl text-center">
                        Order Confirmed!
                    </span>

                </div>


                {/* Message */}

                <div className="flex justify-center items-center">

                    <span className="text-center text-sm sm:text-base text-gray-300">
                        Your transaction is complete. A confirmation email has been sent to your account.
                    </span>

                </div>


                {/* Address Card */}

                <div className="flex flex-col min-h-25 w-full max-w-80 border-2 border-green-700 py-3 px-4 rounded-xl bg-green-950 text-green-200 ">

                    <span className="font-bold text-md">
                        {data.name}
                    </span>

                    <span className="font-bold text-sm mt-1">
                        {data.address}
                    </span>

                    <div className="flex flex-wrap gap-1 mt-1">

                        <span className="font-bold text-sm">
                            {data.city},
                        </span>

                        <span className="font-bold text-sm">
                            {data.zipcode}
                        </span>

                    </div>

                </div>


                {/* Continue Shopping */}

                <div className="w-full flex justify-center items-center">

                    <button
                        onClick={handleClick}
                        className="flex justify-center items-center w-full max-w-60 px-3 bg-orange-600 text-white py-3 rounded-3xl mt-3 hover:bg-orange-700 cursor-pointer"
                    >

                        <span className="font-bold text-sm sm:text-base">
                            CONTINUE SHOPPING
                        </span>

                    </button>

                </div>

            </div>

        </div>

    );

};

export default Confirmation;