import { useFormik } from "formik";
import { useState } from "react";
import "./UserLogin.css";
import * as yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import {API_END_POINTS,BROWSER_ROUTE} from '../../src/Constants/constants.ts'

export function Userlogin() {
  const navigate = useNavigate();
  const [cookies, setcookies] = useCookies(["user_id"]);

  const [loginmessage, setloginmessage] = useState("");

  const formik = useFormik({
    initialValues: {
      user_name: "",
      password: "",
    },
    validationSchema: yup.object({
      user_name: yup.string().required("UserName is Required"),
      password: yup.string().required("Password is Required"),
    }),
    onSubmit: (data) => {
      axios.get(API_END_POINTS.API_GET_USERS).then((response) => {
        let fetchdatta = response.data;
        console.log(fetchdatta);
        const result = fetchdatta.find(
          (user: any) => user.user_name === data.user_name
        );
        if (result) {
          if (result.password === data.password) {
            setloginmessage("User Logged in .....");
            setcookies("user_id", result.user_id);
            navigate(BROWSER_ROUTE.ROUTE_USERDASHBOARD);
          } else {
            setloginmessage("Password is Incorrect ");
          }
        } else {
          setloginmessage("User Name does not exist");
        }
      });
    },
  });

  function NavigateRegisterUser(e: React.MouseEvent) {
    e.preventDefault(); // prevent form submit
    navigate(BROWSER_ROUTE.ROUTE_USER_REGISTER);
  }
  function cancelLogin() {
    navigate(BROWSER_ROUTE.ROUTE_HOME);
  }

  return (
    <section className="login-container">
      <form onSubmit={formik.handleSubmit} className="login-form">
        <h2>User Login</h2>

        <div className="form-group">
          <label htmlFor="user_name">UserName : </label>
          <input
            type="text"
            name="user_name"
            id="user_name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <div className="Error-text">
            {formik.touched.user_name && formik.errors.user_name}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password : </label>
          <input
            type="password"
            name="password"
            id="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <div className="Error-text">
            {formik.touched.password && formik.errors.password}
          </div>
        </div>

        <div className="Error-text">{loginmessage}</div>

        <div className="button-group">
          <button className="buttonslogin" type="submit">
            Submit
          </button>
          <button className="buttonslogin" onClick={NavigateRegisterUser}>
            Register User
          </button>
          <button className="buttonslogin" onClick={cancelLogin} type="submit">
            Cancel
          </button>
          <a href="">Forgot password ? </a>
        </div>
      </form>
    </section>
  );
}
