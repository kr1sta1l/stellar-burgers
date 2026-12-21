import type { RootState } from '../store';
import type { SerializedError } from '@reduxjs/toolkit';
import type {
  TConstructorState,
  TFeedState,
  TIngredient,
  TOrder,
  TUser,
} from '@utils-types';

export const selectIngredients = (state: RootState): TIngredient[] =>
  state.ingredients.items;

export const selectIsIngredientsLoading = (state: RootState): boolean =>
  state.ingredients.isLoading;

export const selectIngredientsError = (state: RootState): SerializedError | null =>
  state.ingredients.error;

export const selectIngredientById =
  (ingredientId: string | undefined) =>
  (state: RootState): TIngredient | undefined =>
    state.ingredients.items.find((ingredient) => ingredient._id === ingredientId);

export const selectConstructorItems = (state: RootState): TConstructorState =>
  state.burgerConstructor;

export const selectOrderRequest = (state: RootState): boolean =>
  state.order.orderRequest;

export const selectOrderModalData = (state: RootState): TOrder | null =>
  state.order.orderModalData;

export const selectFeed = (state: RootState): TFeedState => state.feed;

export const selectFeedOrders = (state: RootState): TOrder[] => state.feed.orders;

export const selectIsFeedLoading = (state: RootState): boolean => state.feed.isLoading;

export const selectProfileOrders = (state: RootState): TOrder[] =>
  state.profileOrders.orders;

export const selectIsProfileOrdersLoading = (state: RootState): boolean =>
  state.profileOrders.isLoading;

export const selectOrderByNumber =
  (orderNumber: number) =>
  (state: RootState): TOrder | undefined => {
    const isRequestedOrder = (order: TOrder): boolean => order.number === orderNumber;
    const { order: fetchedOrder } = state.orderDetails;

    return (
      state.feed.orders.find(isRequestedOrder) ??
      state.profileOrders.orders.find(isRequestedOrder) ??
      (fetchedOrder && isRequestedOrder(fetchedOrder) ? fetchedOrder : undefined)
    );
  };

export const selectIsOrderRequestSettled =
  (orderNumber: number) =>
  (state: RootState): boolean =>
    state.orderDetails.requestedNumber === orderNumber && !state.orderDetails.isLoading;

export const selectUser = (state: RootState): TUser | null => state.user.user;

export const selectUserName = (state: RootState): string | undefined =>
  state.user.user?.name;

export const selectIsAuthChecked = (state: RootState): boolean =>
  state.user.isAuthChecked;

export const selectLoginError = (state: RootState): string | null =>
  state.user.loginError;

export const selectRegisterError = (state: RootState): string | null =>
  state.user.registerError;

export const selectUpdateUserError = (state: RootState): string | null =>
  state.user.updateError;
