import { selectUserName } from '@selectors';
import { AppHeaderUI } from '@ui';
import { useMatch } from 'react-router-dom';

import { useSelector } from '@services/store';

const INGREDIENT_PATH = '/ingredients/:id';

export const AppHeader = (): React.JSX.Element => {
  const userName = useSelector(selectUserName);
  const isIngredientOpen = Boolean(useMatch(INGREDIENT_PATH));

  return <AppHeaderUI userName={userName} isIngredientOpen={isIngredientOpen} />;
};
