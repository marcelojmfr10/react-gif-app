import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

interface AddCategoryProps {
  onNewCategory: (category: string) => void;
}

// setCategories
export const AddCategory = ({ onNewCategory }: AddCategoryProps) => {
  const [inputValue, setInputValue] = useState("");

  const onInputChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    setInputValue(target.value);
  };

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    // console.log('hola mundo desde pruebas');
    event.preventDefault();
    // console.log(inputValue);
    if (inputValue.trim().length <= 1) return;
    // setCategories( (categories) => [inputValue, ...categories]);

    setInputValue("");
    onNewCategory(inputValue.trim());
  };

  return (
    <form onSubmit={onSubmit} aria-label="form">
      <input
        type="text"
        placeholder="Buscar gifs"
        value={inputValue}
        onChange={onInputChange}
      ></input>
    </form>
  );
};
