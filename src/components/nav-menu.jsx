import PropTypes from 'prop-types';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import Image from 'next/image';
import '../index.css';

const Header = ({ texto, link }) => {
  return (
    <div className='bg-neutral-800 p-5'>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <div className="text-white no-underline mr-16 ml-32 font-varela text-xl">
              <ul className="flex items-center">
                <li className="mr-16">
                  <a href="/modulos" className="inline-block leading-none">
                    <Image src="/icon-4m.png" alt="icon for 4m" width={75} height={75} />
                  </a>
                </li>
                <li className="mr-5">
                  <a href={link} className="text-white no-underline border-b-4 border-verde hover:border-gray-400 pb-6">
                    {texto}
                  </a>
                </li>
                <li className="mr-5">
                  <a href={link} className="text-white no-underline border-b-4 border-neutral-800 hover:border-gray-400 pb-5">
                    {texto}
                  </a>
                </li>
              </ul>
            </div>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};

Header.propTypes = {
  texto: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default Header;
