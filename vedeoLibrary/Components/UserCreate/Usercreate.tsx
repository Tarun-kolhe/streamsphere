
import axios from 'axios';
import {useFormik} from 'formik'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as yup from "yup";
import './Usercreate.css'
import {API_END_POINTS,BROWSER_ROUTE} from '../../src/Constants/constants.ts'


export function RegisterUser(){
    const Navigate=useNavigate();
    const [message,setmessage]=useState("");

    const formik=useFormik({
        initialValues:{
         user_id:"",
         user_name:"",
         password:"",
         mobile:""
        },
        validationSchema:yup.object({
          user_id: yup.string().required("UserID is Required"),
          user_name: yup.string().required("UserName is Required"),
          password: yup.string().required("UserName is Required"), 
          mobile: yup.string().required("UserName is Required"),

        }),
        onSubmit: (user) => {
            console.log(user);
            
           axios.post(API_END_POINTS.API_POST_REGISTER_USER,user)
           .then(()=>{
            setmessage("User Registered succcess ")
           })
           alert("User Registered success")
           Navigate(BROWSER_ROUTE.ROUTE_USER_LOGIN)
        }
    })
   

     function handlecancel(){
        Navigate(BROWSER_ROUTE.ROUTE_HOME)
    }

    return(
        <section className='newUser-container'>
            <h2>Register New User </h2>
            <form onSubmit={formik.handleSubmit} className='usercreate-form'>

                <dl>
                    <div className='form-group-user'>
                    <dt> Enter User ID</dt>
                    <dd><input type="text" name="user_id" onChange={formik.handleChange} /></dd>
                    <span className='error-text'>{formik.errors.user_id}</span>
                    </div>

                    <div className='form-group-user'>
                    <dt>Enter Your Name </dt>
                    <dd><input type="text" name="user_name" onChange={formik.handleChange} /></dd>
                    <span className='error-text'>{formik.errors.user_name}</span>
                    </div>
                    
                    <div className='form-group-user'>
                    <dt>Enter Mobile Numbure </dt>
                    <dd><input type="text" name="mobile" onChange={formik.handleChange} /></dd>
                    <span className='error-text' >{formik.errors.mobile}</span>
                    </div>
                    
                    <div className='form-group-user'>
                    <dt>Enter Password </dt>
                    <dd><input type="password" name="password" onChange={formik.handleChange}/></dd>
                    <span className='error-text'>{formik.errors.password}</span>
                     </div>
                </dl>
                <div className='button-group'>
                <button type='submit'>Register User </button>
                <button onClick={handlecancel}>cancel</button>
                <span>{message}</span>
                </div>
                 
            </form>
           
        </section>
        
    )
}