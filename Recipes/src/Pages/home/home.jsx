import React from "react";
import Allcategories from "../../Components/Allcategories";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";

export default function home() {
    let [searcharams] = useSearchParams();

    let categ = searcharams.get("c");

    categ = categ ? categ : "Beef";

    function AllMeals() {
        return axios
            .get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categ}`)
            .then((res) => res.data.meals);
    }

    let { data, isLoading } = useQuery({
        queryKey: ["allMeals", categ],
        queryFn: AllMeals,
    });

    if (isLoading) {
        return (
            <>
                <h2>Loading...</h2>
            </>
        );
    }

    if (data) {
        return (
            <>
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-300">
                    Learn, Cook, Eat Your Food
                </h1>

                <Allcategories />
                <div className="flex flex-wrap justify-center gap-y-4">
                    {data.map((meal) => (
                        <div className="w-[25%] px-4" key={meal.idMeal}>
                            <div className="p-3 flex justify-center items-center flex-col bg-white">
                                <img
                                    src={meal.strMealThumb}
                                    className="w-[130px] rounded-full"
                                    alt=""
                                />
                                <h4 className="my-5">{meal.strMeal}</h4>
                                <Link
                                    className="bg-green-500 p-3 rounded-2xl"
                                    to={`/meal/${meal.idMeal}`}
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </>
        );
    }
}
