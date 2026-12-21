import {
  selectIngredients,
  selectIsOrderRequestSettled,
  selectOrderByNumber,
} from '@selectors';
import { fetchOrderByNumber } from '@slices';
import { Preloader, OrderInfoUI } from '@ui';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';

import type { TIngredient } from '@utils-types';

const NOT_FOUND_TEXT = 'Заказ не найден';

export const OrderInfo = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { number } = useParams();
  const orderNumber = Number(number);
  const isOrderNumberValid = Number.isInteger(orderNumber);
  const orderData = useSelector(selectOrderByNumber(orderNumber));
  const ingredients = useSelector(selectIngredients);
  const isRequestSettled = useSelector(selectIsOrderRequestSettled(orderNumber));

  useEffect(() => {
    if (!orderData && isOrderNumberValid && !isRequestSettled) {
      void dispatch(fetchOrderByNumber(orderNumber));
    }
  }, [dispatch, orderNumber, orderData, isOrderNumberValid, isRequestSettled]);

  /* Готовим данные для отображения */
  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1,
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total,
    };
  }, [orderData, ingredients]);

  if (!orderData && (!isOrderNumberValid || isRequestSettled)) {
    return <p className="text text_type_main-medium pt-10 pb-10">{NOT_FOUND_TEXT}</p>;
  }

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
