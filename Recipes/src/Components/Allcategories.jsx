import React from 'react'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'

export default function Allcategories() {

 let [searcharams] = useSearchParams();

    let categ = searcharams.get("c");

    categ = categ ? categ : "Beef";

 function getAllCategro(){
   return axios.get('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
 
 }

let {data,error,isLoading} = useQuery ({
    queryKey : ["Allcatego"],
    queryFn: getAllCategro,
    select:(data)=>data.data.meals
 })
 
 if (data) {
    return (
    <>
    <div className='flex flex-wrap my-5 gap-5 w-[90%]'>
            {data.map((meal)=><><Link to={`?c=${meal.strCategory}`} className={`bg-amber-50 p-3
            ${categ==meal.strCategory?"bg-amber-400":""}
            
            hover:bg-amber-500 border-2
                 text-black rounded-2xl`}>{meal.strCategory}</Link> </> )}

    </div>
    </>
  )
 }

 if(isLoading){
<>
<h1>Loading....</h1></>
 }
}