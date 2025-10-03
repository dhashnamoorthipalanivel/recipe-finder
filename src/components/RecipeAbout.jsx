import React from 'react';
import { LuChefHat } from "react-icons/lu";
import { HiMiniLink } from "react-icons/hi2";
import chefImage from '../assets/images/chef_Image.png';

const RecipeAbout = () => {
    return (
        <section className="my-10 px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start p-6">

                {/* Left: Description & Actions */}
                <div className="space-y-6 md:col-span-9 w-full">
                    <p className="text-gray-700 leading-relaxed text-[16px] sm:text-[18px] max-h-[200px] overflow-auto">
                        Savor the bold and savory flavors of our <span className="font-semibold">Ground Beef Tacos</span>!
                        The impeccably seasoned ground beef, nestled in warm tortillas, creates a symphony of tastes
                        complemented by vibrant toppings like crisp lettuce, juicy tomatoes, and a dollop of zesty salsa.
                        This recipe promises a fiesta of textures and tastes, making it a perfect choice for a quick
                        and delicious weeknight meal.
                    </p>

                    {/* Tags & Actions */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
                        {/* Tags */}
                        <div>
                            <p className="text-gray-900 font-semibold mb-1">Tags</p>
                            <p className="text-orange-500 text-sm">
                                Mexican Food, Tacos, Spicy, Seafood, Featured Recipe
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-row gap-4">
                            <button className="flex items-center gap-2 bg-gray-950 text-white px-3 py-2 rounded-full hover:bg-orange-500 transition text-[13px] md:text-base">
                                <LuChefHat className="text-xl bg-white text-gray-950 rounded-full p-0.5" />
                                Download Recipe PDF
                            </button>
                            <span className="bg-gray-950 p-2 rounded-full self-start sm:self-center">
                                <HiMiniLink className="text-white text-xl" />
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right: Chef Profile Card */}
                <div className="relative w-full max-w-xs mx-auto md:col-span-3">
                    <img
                        src={chefImage}
                        alt="Chef Maria Rodriguez"
                        className="w-full rounded-xl object-cover shadow-md bg-orange-200"
                    />

                    {/* Overlay content */}
                    <div className="absolute inset-0 flex flex-col justify-between p-4">
                        <button className="self-end text-sm px-3 py-1 rounded-full text-gray-950 underline">
                            {/* Optional CTA */}
                        </button>
                        <div>
                            <p className="text-sm text-gray-700 px-2 py-1 rounded-md bg-white/80 backdrop-blur-sm">
                                Recipe by <span className="font-semibold text-gray-900 pl-1">Chef Maria Rodriguez</span>
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default RecipeAbout;
