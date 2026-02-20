import { useState } from 'react'
import ShoppingList from "./components/ShoppingList"
import AddForm from "./components/AddForm"

function App() {

  const items = [
    { id: 1, name: "melk", bought: false },
    { id: 2, name: "egg", bought: true },
  ];

  const [ShoppingList, setShoppingList ]= useState(items)

  const toggleBought = (id) => {


  }

  return (
    <main>
      <h1>Handleliste</h1>


    </main>
  )

}



export default App
