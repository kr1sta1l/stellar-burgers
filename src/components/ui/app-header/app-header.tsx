import {
  BurgerIcon,
  ListIcon,
  ProfileIcon,
  Logo,
} from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';
import { Link, NavLink } from 'react-router-dom';

import type { TAppHeaderUIProps, TNavLinkState } from './type';

import styles from './app-header.module.css';

const DEFAULT_PROFILE_TEXT = 'Личный кабинет';

const getLinkClassName = ({ isActive }: TNavLinkState): string =>
  clsx(styles.link, isActive && styles.link_active);

const getIconType = (isActive: boolean): 'primary' | 'secondary' =>
  isActive ? 'primary' : 'secondary';

const getTextClassName = (isActive: boolean): string =>
  clsx('text text_type_main-default ml-2', !isActive && 'text_color_inactive');

export const AppHeaderUI = ({
  userName,
  isIngredientOpen = false,
}: TAppHeaderUIProps): React.JSX.Element => (
  <header className={styles.header}>
    <nav className={clsx(styles.menu, 'p-4')}>
      <div className={styles.menu_part_left}>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            getLinkClassName({ isActive: isActive || isIngredientOpen })
          }
        >
          {({ isActive }) => (
            <>
              <BurgerIcon type={getIconType(isActive || isIngredientOpen)} />
              <p
                className={clsx(getTextClassName(isActive || isIngredientOpen), 'mr-10')}
              >
                Конструктор
              </p>
            </>
          )}
        </NavLink>
        <NavLink to="/feed" className={getLinkClassName}>
          {({ isActive }) => (
            <>
              <ListIcon type={getIconType(isActive)} />
              <p className={getTextClassName(isActive)}>Лента заказов</p>
            </>
          )}
        </NavLink>
      </div>
      <Link to="/" className={styles.logo}>
        <Logo className="" />
      </Link>
      <div className={styles.link_position_last}>
        <NavLink to="/profile" className={getLinkClassName}>
          {({ isActive }) => (
            <>
              <ProfileIcon type={getIconType(isActive)} />
              <p className={getTextClassName(isActive)}>
                {userName ?? DEFAULT_PROFILE_TEXT}
              </p>
            </>
          )}
        </NavLink>
      </div>
    </nav>
  </header>
);
