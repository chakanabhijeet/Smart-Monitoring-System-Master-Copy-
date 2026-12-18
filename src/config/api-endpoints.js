import { BASE_URL1 } from "./constants";
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${BASE_URL1}/users/loginuser`,
    RESET_PASSWORD: `${BASE_URL1}/users/resetpass`,
  },

  DASHBOARD: {
    SUMMARY: "/dashboard",
  },

  PRODUCTS: {
    LIST: "/products",
    DETAIL: (id) => `/products/${id}`,
  },
  PERMISSIONS: {
    CREATE: "/permission/createpermission",
  },

  PRODUCTION: {
    ASSEMBLY_SHIFT: "/proddata/assemblyshift",
    PROD_DATA: "/proddata/yesterday",

    IMM_SHIFTWISE: `${BASE_URL1}/proddata/immshiftwise`,
    IMM_LOG: `${BASE_URL1}/proddata/immlog`,
  },

  TENANTS: {
    CREATE: `${BASE_URL1}/tenant/createtenant`,
    LIST: `${BASE_URL1}/tenant/list`,
    VERIFY: `${BASE_URL1}/tenant/verifytenant`,
  },

  DEPARTMENTS: {
    // POST  needs:  Authorization: Bearer <token>
    LIST: `${BASE_URL1}/dept/dtl`,
    CREATE: `${BASE_URL1}/dept/createdept`,
  },

  USERS: {
    LIST: `${BASE_URL1}/users/allusers`,
    CREATE_WITH_DEPT: `${BASE_URL1}/users/createuserdept`,
    VERIFY: `${BASE_URL1}/users/verifytenantuser`,
    RESET_PASSWORD: `${BASE_URL1}/users/resetpass`,
  },

  USER_ROLES: {
    CREATE: `${BASE_URL1}/user-role/createrolesuper`,
    DELETE: `${BASE_URL1}/user-role/delete`,
    TENANT_LIST: `${BASE_URL1}/user-role/tenant/list`,
  },
  

};
