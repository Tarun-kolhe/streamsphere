import {Link,Outlet } from 'react-router-dom'
import './AdminDashboard.css' 


export function UserActions(){
   

    
    
return(
    <div className='action-cont'>
      <button><Link to="add">Block User </Link></button>
      <button><Link to="delete-user">Delete User </Link></button>
       <button><Link to="add-user">Add User </Link></button>
      <Outlet/>
    </div>
      
)
}