import {Link, Outlet } from 'react-router-dom'
import './AdminDashboard.css' 


export function VedeoActions(){
   
    
return(
    <div className='action-cont'>
      <button><Link to="add">Add Video</Link></button>
      <button><Link to="Delete-edit-vedeo">Delete Video</Link></button>
      <button><Link to="edit-vedeo">Edit Video</Link></button>
      <Outlet/>
    </div>
      
)
}