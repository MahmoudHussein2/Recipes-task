import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function Details() {
 let { id } = useParams();

 function getDetails() {
    return axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
  }

let { data, isLoading } = useQuery({
  queryKey: ["meal", id],
  queryFn: getDetails,
});

let meal=data?.data.meals[0]
if(meal){
    return(
        <>
    <h1 className="text-4xl font-bold">{meal.strMeal}</h1>
<div className="flex flex-wrap my-5">
    
<div className='md:w-[33.333%]'>
    <img src={meal.strMealThumb} className='w-full' alt="" />
</div>
<div className='md:w-[33.333%]'>
    <p className='px-5'>
        {meal.strInstructions}
    </p>
</div>
<div className='md:w-[33.333%]'>
    <h3 className='border-b-2 pb-2 border-gray-400'>Ingredients</h3>
<div className='bg-white p-5'>
    <li className='flex my-2 justify-between border-b-2 border-gray-300'>
        <h5>{meal.strIngredient1}</h5>
        <span>{meal.strMeasure1}</span>
    </li>
    <li className='flex my-2 justify-between border-b-2 border-gray-300'>
        <h5>{meal.strIngredient2}</h5>
        <span>{meal.strMeasure2}</span>
    </li>
    <li className='flex my-2 justify-between border-b-2 border-gray-300'>
        <h5>{meal.strIngredient3}</h5>
        <span>{meal.strMeasure3}</span>
    </li>
    <li className='flex my-2 justify-between border-b-2 border-gray-300'>
    <h5>{meal.strIngredient4}</h5>
    <span>{meal.strMeasure4}</span>
</li>
<li className='flex my-2 justify-between border-b-2 border-gray-300'>
    <h5>{meal.strIngredient5}</h5>
    <span>{meal.strMeasure5}</span>
</li>
<li className='flex my-2 justify-between border-b-2 border-gray-300'>
    <h5>{meal.strIngredient6}</h5>
    <span>{meal.strMeasure6}</span>
</li>
<li className='flex my-2 justify-between border-b-2 border-gray-300'>
    <h5>{meal.strIngredient7}</h5>
    <span>{meal.strMeasure7}</span>
</li>
<li className='flex my-2 justify-between border-b-2 border-gray-300'>
    <h5>{meal.strIngredient8}</h5>
    <span>{meal.strMeasure8}</span>
</li>
<li className='flex my-2 justify-between border-b-2 border-gray-300'>
    <h5>{meal.strIngredient9}</h5>
    <span>{meal.strMeasure9}</span>
</li>
</div>
</div>



  </div>

    </>
  )
}
}
