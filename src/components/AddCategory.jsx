import PropTypes from 'prop-types';
import { useState } from 'react'


// setCategories
export const AddCategory = ({onNewCategory}) => {

    const[inputValue, setInputValue] = useState('');

    const onInputChange = ({target}) =>{
        setInputValue(target.value);
    }

    const onSubmit = (event) =>{
      // console.log('hola mundo desde pruebas');
        event.preventDefault();
        // console.log(inputValue);
        if(inputValue.trim().length <= 1) return;
        // setCategories( (categories) => [inputValue, ...categories]);
        
        setInputValue('');
        onNewCategory(inputValue.trim());
    }

  return (
    <form onSubmit={onSubmit} aria-label="form">
        <input type="text" placeholder="Buscar gifs" value={inputValue} onChange={ onInputChange }>
        </input>
    </form>
    
  )
}

AddCategory.propTypes = {
  onNewCategory: PropTypes.func.isRequired
}
