import { useEffect, useState } from "react";
import type { VedeoContract } from "../../contarcts/vedeocontracts";
import "./AddVedeo.css";
import { useFormik } from "formik";
import axios from "axios";
import { BROWSER_ROUTE,API_END_POINTS } from "../../src/Constants/constants";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup';


export function EditVedeo() {
  const [userresponse, setuserresponse] = useState<VedeoContract[]>();
  const Naviate=useNavigate();


  const validationSchema = Yup.object({
  vedeo_id: Yup.number()
    .required('Video ID is required')
    .min(1, 'Video ID must be greater than 0'),

  title: Yup.string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters'),

  description: Yup.string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters'),

  like: Yup.number()
    .required('Like count is required')
    .min(0, 'Likes cannot be negative'),

  url: Yup.string()
    .required('URL is required')
    .url('Must be a valid URL'),

  category_id: Yup.number()
    .required('Category ID is required')
    .min(1, 'Category ID must be greater than 0'),
});

  const formik = useFormik({
    initialValues: {
      vedeo_id: 0,
      title: "",
      description: "",
      like: 0,
      url: "",
      category_id: 0,
    },
    validationSchema:validationSchema,
    onSubmit:(vedeo)=>{
       console.log(vedeo)
        axios.post(API_END_POINTS.API_POST_ADD_VEDEO,vedeo)
        .then(()=>{
            alert("Vedeo Added Suucess")
        })
    }
  });
  function handleCancel(){
    Naviate(BROWSER_ROUTE.ROUTE_HOME)
  }

  return (
    <section className="form-section">
      <h2>Edit Vedeo</h2>
      <form onSubmit={formik.handleSubmit} className="form-container">
        <dl className="datalist-cont">
          <div className="user-input">
            <dt>Vedeo ID : </dt>
            <dd>
              <input type="text" name="vedeo_id" onChange={formik.handleChange}/>
              <span className="errorlabel">{formik.errors.vedeo_id}</span>
            </dd>
          </div>
          <div className="user-input">
            <dt>Vedeo Title :</dt>
            <dd>
              <input type="text" name="title" onChange={formik.handleChange}/>
              <span className="errorlabel">{formik.errors.title}</span>
            </dd>
          </div>

          <div className="user-input">
            <dt>Vedeo Description :</dt>
            <dd>
              <input type="text" name="description" onChange={formik.handleChange}/>
              <span className="errorlabel">{formik.errors.description}</span>
            </dd>
          </div>

          <div className="user-input">
            <dt>Likes : </dt>
            <dd>
              <input type="text" name="like" onChange={formik.handleChange}/>
              <span className="errorlabel">{formik.errors.like}</span>
            </dd>
          </div>
          <div className="user-input">
            <dt> Add Embed Vedeo URL :</dt>
            <dd>
              <input type="text" name="url"onChange={formik.handleChange}/>
              <span className="errorlabel">{formik.errors.url}</span>
            </dd>
          </div>
          <div className="user-input">
            <dt>Select Cateory :</dt>
            <dd>
              <select name="category_id" id="" onChange={formik.handleChange}>
                <option value={124}>Core Java</option>
                <option value={123}>React JS</option>
                <option value={321}>Next JS</option>
                <option value={343}>HTML </option>
                <option value={364}>CSS</option>
                <option value={354}>Javascript</option>
              </select>
            </dd>
            <span className="errorlabel">{formik.errors.category_id}</span>
          </div>

          <button type="submit"> Add Vedeo </button>
          <button onClick={handleCancel}>Cancel </button>
        </dl>
      </form>
    </section>
  );
}
