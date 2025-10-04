
import { useNavigate } from 'react-router-dom'
import './homepage.css'
import { MdPerson, MdPersonAdd, MdAdminPanelSettings } from "react-icons/md";
import {BROWSER_ROUTE} from '../../src/Constants/constants.ts'




export function Homepage(){
    const Navigate =useNavigate();

    function HandleUserLogin(){
     Navigate(BROWSER_ROUTE.ROUTE_USER_LOGIN)
    }
    function handlenewUser(){
        Navigate(BROWSER_ROUTE.ROUTE_USER_REGISTER)
    }
    function HandleAdminLogin(){
        Navigate(BROWSER_ROUTE.ROUTE_ADMIN_lOGIN)
    }

    return (
        <>
        <div className='actions_homepage'>
            <div className='homepage-actions'>
                <MdPerson size={40} color="#007bff"/>
                 <button className='user_login' onClick={HandleUserLogin}>User Login</button>
            </div>
            <div className='homepage-actions'>
                <MdPersonAdd size={40} color="#007bff"/>
                 <button className='new_user' onClick={handlenewUser}>New Use Register</button>
            </div>
            <div className='homepage-actions'>
                <MdAdminPanelSettings size={40} color="#007bff"/>
                 <button className='admin_login' onClick={HandleAdminLogin}>Admin Login</button>
            </div>
        </div>
        </>
    )
}
