import { useState } from "react";
import "./AddVedeo.css";
import { useFormik } from "formik";
import axios from "axios";
import { API_END_POINTS } from "../../src/Constants/constants";
import * as Yup from "yup";

type FormValues = {
  vedeo_id: number;
  title: string;
  description: string;
  like: number;
  url: string;
  category_id: number;
};

export function AddVedeo() {
  // Hold a snapshot of current form values when user clicks "Preview"
  const [previewData, setPreviewData] = useState<FormValues | null>(null);

  const validationSchema = Yup.object({
    vedeo_id: Yup.number()
      .required("Video ID is required")
      .min(1, "Video ID must be greater than 0"),
    title: Yup.string()
      .required("Title is required")
      .min(3, "Title must be at least 3 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(10, "Description must be at least 10 characters"),
    like: Yup.number()
      .required("Like count is required")
      .min(0, "Likes cannot be negative"),
    url: Yup.string().required("URL is required").url("Must be a valid URL"),
    category_id: Yup.number()
      .required("Category ID is required")
      .min(1, "Category ID must be greater than 0"),
  });

  const formik = useFormik<FormValues>({
    initialValues: {
      vedeo_id:0,
      title: "",
      description: "",
      like: 0,
      url: "",
      category_id: 0,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await axios.post(API_END_POINTS.API_POST_ADD_VEDEO, values);
        alert("Video added successfully");
      } catch (e) {
        alert("Failed to add video");
        console.error(e);
      }
    },
  });

  // If you paste normal YouTube URLs, convert to embeddable
  const getEmbedSrc = (url: string) => {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtube.com")) {
        const v = u.searchParams.get("v");
        if (v) return `https://www.youtube.com/embed/${v}`;
      }
      if (u.hostname === "youtu.be") {
        const id = u.pathname.replace("/", "");
        if (id) return `https://www.youtube.com/embed/${id}`;
      }
      return url; // other providers: use as-is
    } catch {
      return ""; // invalid URL -> empty
    }
  };

  const handlePreview = () => {
    // Optionally: only set preview if valid
    // formik.validateForm().then(errs => { if (Object.keys(errs).length === 0) setPreviewData(formik.values); });
    setPreviewData(formik.values);
  };

  return (
    <section className="form-section">
      <div className="form-container">
        <h2>Add Video</h2>

        <form onSubmit={formik.handleSubmit} className="ds">
          <dl className="datalist-cont">
            <div className="user-input">
              <dt>Video ID :</dt>
              <dd>
                <input
                  type="number"
                  name="vedeo_id"
                  value={formik.values.vedeo_id}
                  onChange={(e) =>
                    formik.setFieldValue("vedeo_id", Number(e.target.value))
                  }
                  onBlur={formik.handleBlur}
                />
                {formik.touched.vedeo_id && (
                  <span className="errorlabel">{formik.errors.vedeo_id}</span>
                )}
              </dd>
            </div>

            <div className="user-input">
              <dt>Video Title :</dt>
              <dd>
                <input
                  type="text"
                  name="title"
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.title && (
                  <span className="errorlabel">{formik.errors.title}</span>
                )}
              </dd>
            </div>

            <div className="user-input">
              <dt>Video Description :</dt>
              <dd>
                <input
                  type="text"
                  name="description"
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.description && (
                  <span className="errorlabel">
                    {formik.errors.description}
                  </span>
                )}
              </dd>
            </div>

            <div className="user-input">
              <dt>Likes :</dt>
              <dd>
                <input
                  type="number"
                  name="like"
                  value={formik.values.like}
                  onChange={(e) =>
                    formik.setFieldValue("like", Number(e.target.value))
                  }
                  onBlur={formik.handleBlur}
                />
                {formik.touched.like && (
                  <span className="errorlabel">{formik.errors.like}</span>
                )}
              </dd>
            </div>

            <div className="user-input">
              <dt>Add Embed Video URL :</dt>
              <dd>
                <input
                  type="text"
                  name="url"
                  value={formik.values.url}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.url && (
                  <span className="errorlabel">{formik.errors.url}</span>
                )}
              </dd>
            </div>

            <div className="user-input">
              <dt>Select Category :</dt>
              <dd>
                <select
                  name="category_id"
                  value={formik.values.category_id}
                  onChange={(e) =>
                    formik.setFieldValue("category_id", Number(e.target.value))
                  }
                  onBlur={formik.handleBlur}
                >
                  <option value={0} disabled>
                    Select…
                  </option>
                  <option value={124}>Core Java</option>
                  <option value={123}>React JS</option>
                  <option value={321}>Next JS</option>
                  <option value={343}>HTML</option>
                  <option value={364}>CSS</option>
                  <option value={354}>Javascript</option>
                </select>
                {formik.touched.category_id && (
                  <span className="errorlabel">{formik.errors.category_id}</span>
                )}
              </dd>
            </div>

            <div className="actions">
              <button type="button" onClick={handlePreview}>
                Preview data
              </button>
              <button type="submit">Add Video</button>
            </div>
          </dl>
        </form>
      </div>

      <div className="preview-cont">
        <h2>Video Preview</h2>

        {!previewData && (
          <p className="muted">Click “Preview data” to see a preview here.</p>
        )}

        {previewData && (
          <>
            <div className="preview-data">
              <dt>Video Title :</dt>
              <dd>{previewData.title}</dd>
            </div>

            <div className="preview-data">
              <dt>Video Description :</dt>
              <dd>{previewData.description}</dd>
            </div>

            <div className="preview-data">
              <dt>Video Category ID :</dt>
              <dd>{previewData.category_id}</dd>
            </div>

            <div className="preview-data">
              <dt>Video :</dt>
              <dd>
                <iframe
                  width="420"
                  height="236"
                  src={getEmbedSrc(previewData.url)}
                  title="video preview"
                  frameBorder={0}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </dd>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
