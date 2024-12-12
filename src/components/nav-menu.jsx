import PropTypes from 'prop-types';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import Image from 'next/image';
import '../index.css';

const Header = ({ texto, link, mainPage }) => {
  //Caso haja mais de 3 links no nav-bar, adicionar uma nova <li><a>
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
                  <a href={link.n1} className={`${mainPage === 'nome1' ? 'border-b-4 border-verde pb-6' : 'text-white no-underline hover:border-b-4 border-gray-400 pb-6'}`}>
                    {texto.nome1}
                  </a>
                </li>
                <li className="mr-5">
                  <a href={link.n2} className={` ${mainPage === 'nome2' ? 'border-b-4 border-verde pb-6' : 'text-white no-underline hover:border-b-4 border-gray-400 pb-6'}`}>
                    {texto.nome2}
                  </a>
                </li>
                <li className="mr-5">
                  <a href={link.n3} className={`${mainPage === 'nome3' ? 'border-b-4 border-verde pb-6' : 'text-white no-underline hover:border-b-4 border-gray-400 pb-6'}`}>
                    {texto.nome3}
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
  texto: PropTypes.object.isRequired,
  link: PropTypes.object.isRequired,
  mainPage: PropTypes.string.isRequired,
};

export default Header;
