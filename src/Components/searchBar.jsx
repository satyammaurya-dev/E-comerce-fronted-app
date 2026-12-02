
import { Search } from "lucide-react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

let SearchBar = () => {

    let navigate = useNavigate();

    let [searchParams] = useSearchParams();

    let [input, setInput] = useState(
        searchParams.get("search") || ""
    );

    let handleChange = (e) => {
        setInput(e.target.value);
    };

    let handleSubmit = (e) => {

        e.preventDefault();

        let params = new URLSearchParams(window.location.search);

        if (!input.trim()) {
            params.delete("search");
        } else {
            params.set("search", input.trim());
        }

        let query = params.toString();

        navigate(query ? `/?${query}` : "/");

    };

    return (

        <div className="w-full min-h-20 bg-gray-900 px-4 sm:px-6 lg:px-20 py-4 flex items-center">

            <form
                onSubmit={handleSubmit}
                className="flex items-center w-full gap-2 sm:gap-4"
            >

                {/* Input */}

                <div className="bg-gray-900 border text-gray-400 border-gray-600 h-12 rounded-xl ps-3 sm:ps-4 flex items-center gap-2 flex-1 min-w-0">

                    <Search className="w-5 h-5 shrink-0" />

                    <input
                        className="text-gray-300 h-full w-full min-w-0 rounded-xl focus:outline-none bg-transparent"
                        type="text"
                        value={input}
                        onChange={handleChange}
                        placeholder="Search products..."
                    />

                </div>

                {/* Search Button */}

                <button
                    type="submit"
                    className="w-12 h-12 shrink-0 bg-orange-500 flex justify-center items-center text-2xl rounded-xl hover:bg-orange-600 transition-colors"
                >
                    <Search />
                </button>

            </form>

        </div>
    );
};

export default SearchBar;