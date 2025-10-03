import React from 'react'
import { TbWorld } from "react-icons/tb";
import { LuUserRound, LuChefHat } from "react-icons/lu";
import { IoMdTime } from "react-icons/io";
import { FaRegStar } from "react-icons/fa";

const RecipeInfo = () => {
    const recipesInfo = [
        {
            dish: "Cuisine",
            info: {
                cuisine: "Mexican Food",
                servings: "4 Persons",
                prepTime: "15 Minutes",
                cookTime: "10 Minutes",
                difficulty: "Intermediate Level"
            }
        }
    ];

    const icons = {
        cuisine: <TbWorld />,
        servings: <LuUserRound />,
        prepTime: <IoMdTime />,
        cookTime: <LuChefHat />,
        difficulty: <FaRegStar />
    };

    return (
        <div className="my-6 px-4 md:px-6 lg:px-8">
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {recipesInfo.map((recipe, index) =>
                    Object.entries(recipe.info).map(([key, value], subIndex) => (
                        <li
                            key={`${index}-${subIndex}`}
                            className="flex items-center gap-3 p-3 sm:p-4 rounded-xl shadow-sm"
                        >
                            <div className="text-orange-400 text-xl bg-orange-100 p-2 rounded-full">
                                {icons[key]}
                            </div>
                            <div className="flex flex-col">
                                <p className="text-[12px] sm:text-[15px] text-gray-400 capitalize">{key}</p>
                                <h6 className=" text-[13px] sm:text-[16px] font-semibold">{value}</h6>
                            </div>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default RecipeInfo;
