import PropTypes from 'prop-types';
import Link from 'next/link';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import '../index.css';

const Header = ({ texto, link }) => {
  return (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <Link href={link} className='custom-link'>
              {texto}
            </Link>
            <Link href={link} className='custom-link'>
              {texto}
            </Link>
            <Link href={link} className='custom-link'>
              {texto}
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
  );
};

Header.propTypes = {
  texto: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default Header;
