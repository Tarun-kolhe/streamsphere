import axios from "axios";
import { useEffect, useState } from "react"
import {API_END_POINTS,BROWSER_ROUTE} from '../../src/Constants/constants.ts'
import type {VedeoContract} from '../../contarcts/vedeocontracts.ts'
import { MdEdit, MdDelete, MdOutlineVideoSettings } from "react-icons/md";
import './editdelete.css'
import {Link, Outlet } from 'react-router-dom'





export function EditDeleteVedeo(){

    const [Vedeos,setvedeos] =useState<VedeoContract[]>([]);

    
     useEffect(()=>{
   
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
    
   function handleDelete(vedeoId){

    // http://127.0.0.1:5656/delete-video/2
    axios.delete(`http://127.0.0.1:5656/delete-video/${parseInt(vedeoId)}`)
    .then( response=>{
        alert("vedeo is deleted successfully ")
        console.log("response Code "+response.status);  
    },)
    .catch(()=>{
        alert("Hey fetting issue while deleting the data ")
        console.log("Getting issue while delteting vedeo "); 
    })

   }
    return(
        <div className="main-section-edit-delete">
  <div className="video-cont">
    {Vedeos.map((video) => {
      return (
        <div key={video.vedeo_id} className="video-card">
          <iframe
            src={video.url}
            height={150}
            width={200}
            title={`video-${video.vedeo_id}`}
          ></iframe>
          <button>
            <Link to="edit-vedeo">Edit Video</Link>
            <MdEdit size={24} color="#007bff" />
          </button>
          <button onClick={()=>handleDelete(video.vedeo_id)}>
            <MdDelete size={24} color="#dc3545" />
            Delete Video
          </button>
        </div>
      );
    })}
  </div>
</div>

    )
}