import { createRef } from 'react';
import { getFocusedRouteNameFromRoute } from '@react-navigation/core';
import moment from 'moment';
import { showMessage } from 'react-native-flash-message';

// export function formatRupiah(angka, prefix) {
//   if (angka === undefined) return 0;
//   if (typeof angka === 'number') angka = String(angka);
//   var number_string = angka.replace(/[^,\d]/g, '').toString(),
//     split = number_string.split(','),
//     sisa = split[0].length % 3,
//     rupiah = split[0].substr(0, sisa),
//     ribuan = split[0].substr(sisa).match(/\d{3}/gi);

//   // tambahkan titik jika yang di input sudah menjadi angka ribuan
//   if (ribuan) {
//     separator = sisa ? '.' : '';
//     rupiah += separator + ribuan.join('.');
//   }

//   rupiah = split[1] != undefined ? rupiah + ',' + split[1] : rupiah;
//   return prefix == undefined ? rupiah : rupiah ? 'Rp. ' + rupiah : '';
// }

export function currencyFormat(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
}

export function getTabBarVisibility(route) {
  const routeName = getFocusedRouteNameFromRoute(route);
  // add screen name if you want hide tab bottom in spesific screen. note: name screen must be the same in screen navigator
  // example: ['screenA', 'screenB', ....];
  let notAllowTabRoutes = [
    'ProductDetail',
    'PaymentMethod',
    'ShippingAddress',
    'CartStack',
    'OrderHistory',
    'EditProfile',
    'EditPassword',
    'OrderDetail',
    'AboutUs',
    'AppsInfo',
    'ScanQrCode',
    'DetailCustomer',
    'NewAddress',
    'AddBuyer',
    'DetailRequest',
    'WorkOrder',
    'DetailWorkOrder',
    'TransactionsDetail',
  ];

  if (notAllowTabRoutes.includes(routeName)) {
    return 'none';
  }

  return 'flex';
}

export function getCartTotal(cartItems) {
  if (cartItems.length < 1) {
    return;
  }

  return cartItems.reduce((result, item) => {

    return result += parseInt(item.qty)
  }, 0);
}

export function getTotalProduct(items) {
  if (items.length < 1) {
    return;
  }

  return items.reduce((result, item) => {
    return (result += parseInt(item.total));
  }, 0);
}

export function getTotalPrice(cartItems) {
  if (cartItems.length < 1) {
    return;
  }

  return cartItems.reduce((sum, { harga, qty }) => sum + harga * qty, 0);
}

export const navigationRef = createRef();

export function navigate(name, params) {
  navigationRef.current?.navigate(name, params);
}

export function generateArrayOfYears() {
  var max = moment().year();
  var min = max - 4;
  var years = [];

  for (var i = max; i >= min; i--) {
    years.push(i);
  }
  return years;
}

export function formatRupiah(angka, prefix) {
  if (angka === undefined) return 0;
  if (typeof angka === 'number') angka = String(angka);
  var number_string = angka.replace(/[^,\d]/g, '').toString(),
    split = number_string.split(','),
    sisa = split[0].length % 3,
    rupiah = split[0].substr(0, sisa),
    ribuan = split[0].substr(sisa).match(/\d{3}/gi);

  // tambahkan titik jika yang di input sudah menjadi angka ribuan
  if (ribuan) {
    separator = sisa ? '.' : '';
    rupiah += separator + ribuan.join('.');
  }

  rupiah = split[1] != undefined ? rupiah + ',' + split[1] : rupiah;
  return prefix == undefined ? rupiah : rupiah ? 'Rp. ' + rupiah : '';
}

export function showErrorMessage({ message }) {
  showMessage({
    type: 'danger',
    message: 'Error',
    description: message,
    icon: 'danger',
    duration: 5000,
  });
}

export function showSuccessMessage({ message }) {
  showMessage({
    type: 'success',
    message: 'Sukses',
    description: message,
    icon: 'success',
    duration: 5000,
  });
}
