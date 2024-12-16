import PropTypes from 'prop-types';
import '../global.css';


const Submit = ({ texto, largura, onClick, ...props}) => {
  return (
    <button type="submit" 
            onClick={onClick}
            style={{ width: largura }} 
            className="flex 
                      items-center 
                      justify-center 
                      h-10 
                      border 
                      border-cinza_c2 
                      bg-verde 
                      rounded
                      text-sm 
                      shadow-xl 
                      hover:text-white
                      hover:bg-verde_escuro 
                      duration-300"
                      {...props}>
      {texto}
    </button>
  );
};

Submit.propTypes = {
  texto: PropTypes.string.isRequired,
  largura: PropTypes.string.isRequired, // Pode ser em px, %, rem, etc.
};

export default Submit;
