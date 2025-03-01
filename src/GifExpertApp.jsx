import { useState } from "react"
import { AddCategory, GifGrid } from "./components";

export const GifExpertApp = () => {

  const[categories, setCategories] = useState(['One Punch']);

  const onAddCategory = (newCategory) => {
    // categories.push('Valorant'); no utilizar, ya que esto provoca una mutación
    // console.log(newCategory);
    if(categories.includes(newCategory)) return;
    setCategories([newCategory, ...categories]);
    // setCategories(cat => [...cat, 'Valorant']);
  }

  return (
    <>
      <h1>GifExpertApp</h1>

      <AddCategory
        // setCategories={setCategories} 
        onNewCategory={(value) => onAddCategory(value)}
      />

      {categories.map(category =>
      (
        <GifGrid key={category} category={category} />
      )
      )
      }

    </>
  )
}

// ESKc3L6OmIAsnoiVSwa0Yu7RXKBIfnBX
