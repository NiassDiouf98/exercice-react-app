// Hooks
// class based component
// rules of hooks
// never call hooks inside loops, conditions or nested functions
// never call hooks from regular javascript functions
// use hooks only at the top level of a functional component or in their own custom hooks
// 

// import { useEffect, useState } from "react";

// function Example() {
//     const [count, setCount] = useState(100); // ❌ Incorrect usage of hook
//     const [randomNo, setRandomNo] = useState(
//         Math.floor(() => Math.random() * 101)
//     };
//     useEffect(() => {
//         if (true) console.log(render);
//     });
    
//     return <p> {count} </p>
// }

// function Hook() {
//   return (
//     <div>
//       <h1>Hook Component</h1>
//     </div>
//   );
// }

// export default Hook;