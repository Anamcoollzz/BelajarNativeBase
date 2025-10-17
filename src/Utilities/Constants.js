export const COLORS = {
  PRIMARY: '#fffff',
};

// export const BASE_URL_PRODUCT = 'https://app.lisajayamandirifood.com/produk/';
// export const DEFAULT_IMAGE_PRODUCT = 'https://apptesting.lisajayamandirifood.com/assets/images/default-image.png';
// export const BASE_URL_PROOF_PAYMENT = 'https://app.lisajayamandirifood.com/payment_proof/';
// export const BASE_URL_BUYER = 'https://app.lisajayamandirifood.com/pembeli/'
// export const API_BASE_URL = 'https://app.lisajayamandirifood.com/api/';

export const BASE_URL_PRODUCT = 'https://apptesting.lisajayamandirifood.com/produk/';
export const DEFAULT_IMAGE_PRODUCT = 'https://apptesting.lisajayamandirifood.com/assets/images/default-image.png';
export const BASE_URL_PROOF_PAYMENT = 'https://apptesting.lisajayamandirifood.com/payment_proof/';
export const BASE_URL_BUYER = 'https://apptesting.lisajayamandirifood.com/pembeli/';
export const API_BASE_URL = 'https://apptesting.lisajayamandirifood.com/api/';

export const API_ENDPOINT = {
  AUTH: {
    LOGIN: 'login',
    REGISTER: 'register',
    LOGOUT: 'logout',
    GET_PROFILE: 'data-user',
    UPDATE_PROFILE: 'update-profile',
    UPDATE_PASSWORD: 'update-password',
    FORGOT_PASSWORD: 'forget-password',
    RESET_PASSWORD: 'create-new-password'
  },
  PRODUCTS: {
    PRODUCT: 'product',
    PRODUCT_BY_ID: 'product-id',
    PRODUCT_BY_CATEGORY: 'product-categori',
    PRODUCT_BY_UNIT: 'product-satuan',
    PRODUCT_UNIT: 'satuan',
    CATEGORY_PRODUCT: 'kategori',
    IMAGES_PRODUCT: 'get-image',
    CATEGORY: 'kategori',
    UNIT: 'satuan'
  },
  ORDERS: {
    GET_ORDER: 'get-order',
    STORE_PRODUCT: 'store-product',
    PAYMENT_METHOD: 'payment-method',
    DETAIL_ORDER: 'detail-order',
    PROOF_PAYMENT: 'proof-payment'
  },
  CART: {
    GET_CART: 'my-trolley',
    ADD_CART: 'add-trolley',
    UPDATE_CART: 'update-trolley',
    DELETE_CART: 'delete-trolley'
  },
  ACCOUNT: {
    GET_ADDRESS: 'get-address',
    ADD_ADDRESS: 'add-address',
    DELETE_ADDRESS: 'delete-address',
    PRIMARY_ADDRESS: 'make-primary',
    STORE_SIGNING: 'store-ttd'
  },
  CUSTOMER: {
    GET_CUSTOMER: 'my-customer',
    ADD_CUSTOMER: 'add-customer',
    GET_CUSTOMERS_ADDRESS: 'get-customer-address',
    FIND_CUSTOMER_MD5: 'customers/md5/',
    FIND_CUSTOMER: 'customers/normal/'
  },
  HRMS: {
    GET_ATTENDANCE: 'get-attendance',
    DETAIL_ATTENDANCE: '',
    GET_BLANKO: 'my-blanko',
    FILTER_BLANKO: 'filter-blanko',
    DETAIL_BLANKO: 'detail-blanko',
    GET_SALARY: 'get-payroll',
    PRINT_SALARY_SLIP: ''
  },
  DASHBOARD: {
    POPULAR_PRODUCTS: 'popular-product-dashboard',
    LATEST_ORDER: 'get-latest-dashboard',
    LOWEST_STOCK: 'stok-rendah',
    WAITING_PK: 'waiting-pk',
    GET_MAX_ORDER: 'get-max-order',
    SALES_DASHBOARD: 'sales-dashboard'
  },
  WORK_ORDERS: {
    GET_WORK_ORDERS: 'all-pk',
    FILTER_WORK_ORDERS: 'pk-bydates',
    DETAIL_WORK_ORDER: 'detail-product-pk'
  },
  REQUEST: {
    GET_REQUEST: 'list-request',
    DETAIL_REQUEST: 'detail-request',
    ADD_REQUEST: 'new-request',
    STORE_SIGNING_REQUEST: 'store-request-ttd'
  },
  SHIPPINGS: {
    GET_SHIPPINGS: 'get-shippings',
    FILTER_SHIPPINGS: 'pk-bydates',
    UPDATE_SHIPPINGS: 'update-to-send',
    INCOME_SHIPPINGS: 'financial-shipping',
    DETAIL_BY_PRODUCTS: 'detail-product-shipping',
    DETAIL_BY_TRANSACTIONS: 'detail-transaction-shipping',
    UPDATE_SHIPPING_PRODUCTS: 'product-shipping',
    UPDATE_SHIPPING_TRANSACTION: 'update-status-transaction',
  },
  RETURN_GALLON: 'gallonreturn',
}

export const orderStatus = [
  {status: 'menunggu', color: 'trueGray.400', icon: 'alarm'},
  {status: 'siap di antar', color: 'yellow.400', icon: 'cube-outline'},
  {status: 'di antar', color: 'lightBlue.400', icon: 'cube-send'},
  {status: 'selesai', color: 'emerald.400', icon: 'clipboard-check-outline'},
]