import { createStore,applyMiddleware } from "redux";
import productReducer from "./product/reducer";
import { thunk } from "redux-thunk";
import logger from "redux-logger";

const store=createStore(productReducer,applyMiddleware(thunk,logger))

export default store