import { useNavigate, Link } from "react-router";
import { House, ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { cartContext } from "../Context/cartContext";

import Badge from "@mui/material/Badge";

let Navbar = () => {

    let navigate = useNavigate();

    const { addToCart } = useContext(cartContext);

    // Calculate total cart quantity
    const totalItems = addToCart.reduce((total, product) => {
        return total + product.quantity;
    }, 0);

    let handleClick = () => {
        navigate("/");
    };

    return (

        <nav className="w-full bg-gray-950 sticky top-0 z-50 border-b border-gray-800">

            <div className="w-full h-16 px-4 sm:px-6 lg:px-16 flex justify-between items-center">

                {/* Logo Section */}

                <div className="flex gap-2 items-center">

                    <span
                        onClick={handleClick}
                        className="text-orange-500 cursor-pointer"
                    >
                        <House className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>

                    <p className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-wider whitespace-nowrap">

                        WDM

                        <span className="text-orange-500 ms-1">
                            STORE
                        </span>

                    </p>

                </div>


                {/* Cart Section */}

                <Link to="/cart">

                    <div className="bg-gray-900 w-9 h-9 sm:w-10 sm:h-10 flex justify-center items-center rounded-lg text-orange-500 border border-orange-900 hover:bg-gray-800 transition-colors">

                        <Badge
                            badgeContent={totalItems}
                            color="error"
                            max={99}
                        >

                            <ShoppingCart className="w-5 h-5" />

                        </Badge>

                    </div>

                </Link>

            </div>

        </nav>

    );

};

export default Navbar;