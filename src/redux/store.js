import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './slice'
import productsReducer from './productSlice'
 const store = configureStore({
    reducer:{
        cartState:cartReducer,
        products:productsReducer
    }
})
export default store;