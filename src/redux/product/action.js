import axios from "axios";
import { ADD_PRODUCT, FETCH_PRODUCTS } from "./types";

export const fetchProductsAction = (products) => {
  return {
    type: FETCH_PRODUCTS,
    payload: products,
  };
}

export const addProductAction = (product) => {
    return {
        type: ADD_PRODUCT,
        payload: product,
    };
}

export const addProductWithThunk = (product) => {
    return (dispatch) => {
        axios.post('http://localhost:3000/products', product)
        .then(res => dispatch(addProductAction(res.data)))
        .catch(err => console.log(err))
    }
}

export const getProductsWithThunk = () => {
  return  (dispatch) => {
    axios.get('http://localhost:3000/products')
    .then(res=>dispatch(fetchProductsAction(res.data)))
    .catch(err=>console.log(err))
    }
}
