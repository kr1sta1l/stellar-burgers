import { combineReducers } from '@reduxjs/toolkit';

import {
  burgerConstructorReducer,
  feedReducer,
  ingredientsReducer,
  orderDetailsReducer,
  orderReducer,
  profileOrdersReducer,
  userReducer,
} from './slices';

export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  burgerConstructor: burgerConstructorReducer,
  order: orderReducer,
  orderDetails: orderDetailsReducer,
  feed: feedReducer,
  profileOrders: profileOrdersReducer,
  user: userReducer,
});
