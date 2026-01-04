import { useState } from 'react';
// import styles from './App.module.css';
import Product from './Product';

function App() {
  // const name = 'Alice';
  // const age = 30;
  // const isMale = true;

  //corrected greeting function
  // const greeting = () => {
  //   if (name) {
  //     return 'Bonjour ${name}';
  //   }
  // }

  // //old greeting implementation
  // function oldGreeting() {
  //   if (name) {
  //     return 'Hello ' + name;
  //   }
  // }

  //inserted style object
  // const style = {
  //   color: 'blue',
  //   backgroundColor: 'lightgray',
  //   padding: '10px',
  //   borderRadius: '5px'
  // };
  
  // useState(0);
  // const [count, setCount] = useState(0);

  // Todo app structure
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim() !== '') {
      setTodos([...todos, input]);
      setInput('');
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 py-8 px-4 text-center">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-semibold mb-6">My Todo App</h1>

        <input value={input} onChange={e => setInput(e.target.value)} type="text" className='border-4' />
        <button 
          onClick={addTodo}
          className='bg-black text-white p-2 rounded-md ml-2'>click</button>

      </div>

      <h2 className='text-2xl font-semibold text-center mt-6 underline'>Todo List</h2>
      <ul className='mt-4 list-disc list-inside'>
        {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
        ))}
      </ul>

      {/* <h1>Hello { name }</h1>
      <h2>Modou a { age } ans</h2>
      <p>{ greeting }</p>
      <h3>Modou est { isMale ? 'un homme' : 'une femme' }</h3>
      <h3>Compteur { count }</h3>
      <button onClick={() => setCount(count + 1)}>Incrémenter</button>
      <button onClick={() => setCount(count - 1)}>Décrementer</button> */}

      {/* <p className={styles.error}>Ceci est un message d'erreur</p>

      <Product
        name="Laptop"
        price={999.99}
        description="A high-performance laptop suitable for all your computing needs."
      />
      <Product
        name="Smartphone"
        price={699.99}
        description="A sleek smartphone with the latest features and technology."
      />
      <Product
        name="Headphones"
        price={199.99}
        description="Noise-cancelling headphones for an immersive audio experience."
      />
      <Product
        name="Smartwatch"
        price={299.99}
        description="A stylish smartwatch to keep you connected on the go."
      /> */}

    </div>
  )
}

export default App
