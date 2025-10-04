export const API_BASE_URL:string = "http://127.0.0.1:5656/";


export const API_END_POINTS = {
  API_GET_USERS: `${API_BASE_URL}get-users`,
  API_GET_ADMIN: `${API_BASE_URL}get-admin`,
  API_GET_CATEGORIES: `${API_BASE_URL}get-categories`,
  API_GET_VEDEOS: `${API_BASE_URL}get-vedeos`,
  API_POST_REGISTER_USER: `${API_BASE_URL}register-user`,
  API_POST_ADD_VEDEO: `${API_BASE_URL}add-video`,
  GET_VIDEO_BY_CAT_ID: (catId: string | number) => `${API_BASE_URL}get-videobycatid/${catId}`,
  API_GET_VEDEO_BY_VID_ID:(vidId: string | number) => `${API_BASE_URL}get-videobyvidid/${vidId}`,
  API_DEL_DELETE_VEDEO: (vidid: string | number) =>`${API_BASE_URL}delete-video/${vidid}`,
  API_PUT_EDIT_VEDEO: (vidid: string | number) =>`${API_BASE_URL}edit-video/${vidid}`,
};

export const BROWSER_ROUTE = {
  ROUTE_HOME:'/',
  ROUTE_USER_LOGIN: `/user-login`,
  ROUTE_ADMIN_lOGIN: `/admin-login`,
  ROUTE_USER_REGISTER: `/user-register`,
  ROUTE_USERDASHBOARD: `/user-dashboard`,
  ROUTE_ADMIN_DASHBOARD: `/admin-dashboard`,
  ROUTE_ADD_VEDEO:`/add-vedeo`
};


