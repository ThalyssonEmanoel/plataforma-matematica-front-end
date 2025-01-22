import PropTypes from 'prop-types';
import '../global.css';


const Submit = ({ texto, largura, onClick, dataTest}) => {
  return (
    <button type="submit" 
            onClick={onClick}
            style={{ width: largura }} 
            data-test={dataTest}
            className="btn 
                  h-10 border 
                  border-cinza_c2 
                  bg-verde 
                  rounded 
                  text-black
                  text-sm 
                  shadow-xl 
                  hover:text-white 
                  hover:bg-verde_escuro 
                  duration-300" >
      {texto}
    </button>
  );
};

Submit.propTypes = {
  texto: PropTypes.string.isRequired,
  largura: PropTypes.string.isRequired, // Pode ser em px, %, rem, etc.
};

export default Submit;
