import { selectIngredientById } from '@selectors';
import { IngredientDetailsUI } from '@ui';
import { useParams } from 'react-router-dom';

import { useSelector } from '@services/store';

const NOT_FOUND_TEXT = 'Ингредиент не найден';

export const IngredientDetails = (): React.JSX.Element => {
  const { id } = useParams();
  const ingredientData = useSelector(selectIngredientById(id));

  if (!ingredientData) {
    return <p className="text text_type_main-medium pt-10 pb-10">{NOT_FOUND_TEXT}</p>;
  }

  return <IngredientDetailsUI ingredientData={ingredientData} />;
};
