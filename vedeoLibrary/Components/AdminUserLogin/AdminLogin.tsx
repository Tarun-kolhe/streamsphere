import { useFormik } from "formik";
import {useState } from "react";
import * as yup from "yup";
import axios from "axios";
import {useNavigate } from "react-router-dom";
import './AdminLoin.css'
import { useCookies } from "react-cookie";
import {API_END_POINTS,BROWSER_ROUTE} from '../../src/Constants/constants.ts'

//import type {Iadmindetail} from '../../contarcts/AdminData'

export function AdminLogin() {
    const navigate=useNavigate();
  //const [users, setusers] =  useState<Iadmindetail[]>([]);
   const [cookies, setcookies] = useCookies(["username"]);

  function handleCancel(){
    navigate(BROWSER_ROUTE.ROUTE_HOME)
  }

  const [loginmessage, setloginmessage] = useState("");
  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: yup.object({
      username: yup.string().required("UserName is Required"),
      password:yup.string().required("Password is Required")
    }),

    onSubmit: (data) => {
    axios.get(API_END_POINTS.API_GET_ADMIN)
    .then((response) => {
    let dataadmin=response.data;
    //setusers(response.data);
         let result = dataadmin.find((user:any) => {
          console.log(data.username)
          return user.username==data.username});
          console.log(result+" result status");

        if(result){
          if(result.password===data.password){
            setloginmessage("User Logged in .....")
            console.log("User Logged in success");
            setcookies('username',data.username)
            navigate(BROWSER_ROUTE.ROUTE_ADMIN_DASHBOARD)  
          } 
          else{
            setloginmessage("Password is Incorrect ");  
          }      
        }
        else{
            setloginmessage("User Name is Not Exist ");
        }
        })
      console.log(data);
    },
  });

  return (
    <section className="admin-login-container">
        <h2>Admin Login </h2>
    <form onSubmit={formik.handleSubmit}>
      <dl>
        <div className="input-group">
        <dt>UserName</dt>
          <input type="text" name="username" onChange={formik.handleChange} onBlur={formik.handleBlur} />
        <dd className="Error-text">
          {formik.touched.username && formik.errors.username}
        </dd>
        </div>
        <div className="input-group">
        <dt>Password   </dt>
          <input  className="inputbox"type="password" name="password" onChange={formik.handleChange} onBlur={formik.handleBlur}/>
        <dd className="Error-text">
          {formik.touched.password && formik.errors.password}
        </dd>
        <span className="Error-text">{loginmessage}</span>
        </div>
      </dl>

      <div className="action-button">
        <button type="submit">Submit</button>
      <button onClick={handleCancel}>Cancel</button>
      </div>
      
    </form>
    </section>
  );
}
