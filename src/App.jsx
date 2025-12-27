import { useState } from 'react';
import styles from './App.module.css';
import Product from './Product';

function App() {
  const name = 'Alice';
  const age = 30;
  const isMale = true;

  //corrected greeting function
  const greeting = () => {
    if (name) {
      return 'Bonjour ${name}';
    }
  }

  // //old greeting implementation
  // function oldGreeting() {
  //   if (name) {
  //     return 'Hello ' + name;
  //   }
  // }

  //inserted style object
  const style = {
    color: 'blue',
    backgroundColor: 'lightgray',
    padding: '10px',
    borderRadius: '5px'
  };
  
  // useState(0);
  const [count, setCount] = useState(0);

  return (
    <div className="app" style={style}>
      <h1>Hello { name }</h1>
      <h2>Modou a { age } ans</h2>
      <p>{ greeting }</p>
      <h3>Modou est { isMale ? 'un homme' : 'une femme' }</h3>
      <h3>Compteur { count }</h3>
      <button onClick={() => setCount(count + 1)}>Incrémenter</button>
      <button onClick={() => setCount(count - 1)}>Décrementer</button>

      <p className={styles.error}>Ceci est un message d'erreur</p>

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
      />

    </div>
  )
}

export default App
