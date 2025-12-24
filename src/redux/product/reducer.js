function productReducer(state = [], action) {
   switch (action.type) {
     case "ADD_PRODUCT":
       return [...state, action.payload];
   case 'FETCH_PRODUCTS':
        return action.payload;
   }


return state;
}

export default productReducer;