import { BrowserRouter,Route,Routes } from "react-router";
import {Layout} from '../Components/Header/Header'
import{Userlogin} from '../Components/Userlogin/UserLogin'
import {RegisterUser} from '../Components/UserCreate/Usercreate'
import {AdminLogin} from '../Components/AdminUserLogin/AdminLogin'
import{Userdashboard} from '../Components/UserDashboard/Userdashboard'
import {Homepage} from '../Components/Homepage/homepage'
import {AdminDashBoard} from '../Components/AdminDasboard/AdminDashBoard'
import { BROWSER_ROUTE } from "./Constants/constants";
import{AddVedeo} from '../Components/VedeoAdminActions/AddVedeo'
import{VedeoActions} from '../Components/AdminDasboard/VedeoActions'
import{UserActions} from '../Components/AdminDasboard/Useractions'
import {EditDeleteVedeo} from '../Components/VedeoAdminActions/EditDeleteVede'
import {EditVedeo} from '../Components/VedeoAdminActions/EditVedeo'




function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wrapper with Header */}
        <Route path={BROWSER_ROUTE.ROUTE_HOME} element={<Layout />}>
          <Route index element={<Homepage />} />
          <Route path={BROWSER_ROUTE.ROUTE_USER_LOGIN} element={<Userlogin />} />
          <Route path={BROWSER_ROUTE.ROUTE_USER_REGISTER} element={<RegisterUser />} />
          <Route path={BROWSER_ROUTE.ROUTE_ADMIN_lOGIN} element={<AdminLogin />} />
          <Route path={BROWSER_ROUTE.ROUTE_USERDASHBOARD} element={<Userdashboard />} />
          <Route path={BROWSER_ROUTE.ROUTE_ADMIN_DASHBOARD} element={<AdminDashBoard/>}/>
          
           {/*Here admin menus i kept*/}
          <Route path={BROWSER_ROUTE.ROUTE_ADMIN_DASHBOARD} element={<AdminDashBoard />}>
            {/* Video Actions */}
            <Route path={"Vedeo-action"} element={<VedeoActions/>}>
            <Route path={"add"} element={<AddVedeo/>} />
            <Route path="Delete-edit-vedeo" element={<EditDeleteVedeo/>} />
            <Route path="edit-vedeo" element={<EditVedeo/>} />
            
            </Route>

            {/* User Actions */}
            <Route path={"User-action"} element={<UserActions/>}>
            <Route path={"add-user"} element={<RegisterUser/>} />
            <Route path="delete-user" element={<AddVedeo/>} />
            </Route>
          </Route>


        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
