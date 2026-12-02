
import { Tag } from "lucide-react";
import { useSearchParams } from "react-router";

let Category = () => {

    let [searchParams, setSearchParams] = useSearchParams();

    const buttons = ["All", "Laptop", "Phone", "Camera", "Tablet"];

    const activeTab = searchParams.get("category") || "All";

    let handleClick = (item) => {

        setSearchParams((prev) => {

            let params = new URLSearchParams(prev);

            if (item === "All") {
                params.delete("category");
            } else {
                params.set("category", item);
            }

            return params;

        });

    };

    return (

        <div className="w-full min-h-20 px-4 sm:px-6 lg:px-20 py-4 flex flex-wrap items-center gap-3 sm:gap-5">

            <span className="text-orange-500">
                <Tag />
            </span>

            {buttons.map((item) => {

                const isActive = activeTab === item;

                return (

                    <button
                        key={item}
                        onClick={() => handleClick(item)}
                        className={`border h-9 px-3 sm:px-4 rounded-2xl inline-flex justify-center items-center leading-none transition-colors cursor-pointer whitespace-nowrap ${
                            isActive
                                ? "border-orange-600 bg-orange-600 text-white font-medium"
                                : "border-gray-600 bg-gray-900 text-white hover:bg-gray-800"
                        }`}
                    >
                        {item}

                    </button>

                );

            })}

        </div>

    );
};

export default Category;