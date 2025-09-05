import React from 'react'
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/sidebar"

export default function Layout() {
  return (
<>
<Sidebar />

<div className='sm:ml-72 my-5'>
    <Outlet/>

</div>

</>
)
}
