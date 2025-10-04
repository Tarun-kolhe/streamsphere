import { useNavigate } from 'react-router-dom';
import './Header.css'
import { Cookies, useCookies } from 'react-cookie'
import { Outlet } from "react-router-dom";
import { BROWSER_ROUTE } from '../../src/Constants/constants.ts'
import { MdAdminPanelSettings, MdPerson } from "react-icons/md";




export function Layout() {
  const [cookie, setcookies, removeCookies] = useCookies(["user_id", "username"])

  const Navigate = useNavigate();
  let userflag = cookie.user_id;
  let adminfalg = cookie.username;

  function handleuserLogout() {
    if (userflag) {
      removeCookies('user_id');
      Navigate(BROWSER_ROUTE.ROUTE_USER_LOGIN)
    }
  }
  function handleadminLogout() {
    if (adminfalg) {
      removeCookies('username');
      Navigate(BROWSER_ROUTE.ROUTE_ADMIN_lOGIN)
    }
  }

  function defaultpage() {
    if (!userflag || adminfalg) {
      Navigate(BROWSER_ROUTE.ROUTE_HOME)
    }

  }


  return (
    <>
      <header className="header-container">
        <div onClick={defaultpage}>VedoLibrary</div>
        {userflag ? <button className="admin-logout-session" onClick={handleuserLogout}>
          <MdPerson size={40} color="#007bff" title="user Logged In" />
          User: {userflag}</button> : null}
        {adminfalg ? <button className="admin-logout-session" onClick={handleadminLogout}>
          <MdAdminPanelSettings size={40} color="#007bff" title="Admin Logged In" />
          Admin:{cookie.username}</button> : null}
      </header>
      <Outlet />
    </>

  )
}