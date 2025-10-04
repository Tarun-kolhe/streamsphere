import { useEffect, useState } from "react";
import type {VedeoContract} from '../../contarcts/vedeocontracts.tsx'
import axios from 'axios'
import './Userdashboard.css'
import { useDispatch, useSelector } from "react-redux";
import {addToSaveList} from '../../src/slicers/Vedeoslicer.tsx'
import Vedeoslice from '../../src/slicers/Vedeoslicer.tsx'
import Store from "../../src/Store/Store.tsx";
import { Cookies, useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import {API_END_POINTS,BROWSER_ROUTE} from '../../src/Constants/constants.ts'




//const vedeos = useSelector((state: s) => state.vedeo);
//const vedeocount= useSelector((state:any)=> state.vedeo.vedeocount)

export function Userdashboard(){
    const despatch=useDispatch();
    const [Vedeos,setvedeos] =useState<VedeoContract[]>([]);
    const Navigate=useNavigate()
    const [cookies] = useCookies(["user_id"]);


   useEffect(()=>{
    if (!cookies.user_id) {
     Navigate("/login");
    }
    axios.get(API_END_POINTS.API_GET_VEDEOS)
    .then(response=>{
       setvedeos(response.data)
       console.log(response.data)
       console.log("Vedeo fetched "+ Vedeos);
    },)
    .catch(()=>{
        console.log("Getting issue while fetching data ");
        
    })
   },[])

   function handleSaveClick(vedeo:VedeoContract){
      despatch(addToSaveList(vedeo));
   }

    return(
        <section>
            <div className="category-container">
            <span>Categories</span>
                <select name="cateories">
                    <option value="All Vedeos">All Vedeos</option>
                    <option value="Core Java">Core Java</option>
                    <option value="React JS">React JS</option>
                    <option value="Javascript">Javascript</option>
                    <option value="CSS">CSS</option>
                </select>
            </div>

          
        
        <div className="vedeo-container">
        {
            Vedeos.map((vedeo)=>{
             return < div id={vedeo.vedeo_id.toString()}>
                 <span>{vedeo.title}</span>
                 <span>{vedeo.description}</span>
                 <iframe src={vedeo.url}></iframe>
                 <div className="vedeodetails">
                 <span>{`Likes : ${vedeo.like}`}</span>
                 <span>{`Views: ${vedeo.views}`}</span>
                 <button onClick={()=>handleSaveClick(vedeo)}className="btn-vedeocantrols">Watch Later</button>
                 </div>
                
             </div>
            
            })
        }
        </div>
        </section>
    )
}