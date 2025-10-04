import './AdminDashboard.css'
import { Cookies, useCookies } from "react-cookie";
import {Link, useNavigate,Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import {BROWSER_ROUTE} from '../../src/Constants/constants.ts'



export function AdminDashBoard(){
    const [cookies] = useCookies(["username"]);
   const Navigate=useNavigate()

     useEffect(() => {
    if (!cookies.username) {
      console.log("Redirecting to admin-login");
      Navigate(BROWSER_ROUTE.ROUTE_ADMIN_lOGIN);
    }
   }, [cookies.username, Navigate]);

   function HandleVedeoActions(){
     Navigate("Vedeo-action")
   }
    function HandleUserActions(){
     Navigate("User-action") 
   }
  


    return(
       <div className='admin-container'>
        <div className='admin-actions-container'>
         <button onClick={HandleVedeoActions}>Vedeo Actions</button>
         <button onClick={HandleUserActions}>User Actions</button>
         <button>Admin Actions</button>
         <button>Layout Config</button>
         <button>DB Connection config</button>
         <button>Google Analytics config</button>
         <button>Monitoring Site</button>
         <button>Firebase Config</button>
        </div>

        <div className='admin-console'>
          <div className='console-actions'>
                 {/* This is where child routes will render */}
                 <Outlet />
          </div>
        
        </div>
       </div>
    )
}