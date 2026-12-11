
//  import Home from "./components/Home";
//  import About from "./components/About";

//  import Services from "./components/Services";
//  import Contact from "./components/Contact";
//  import Blog from "./components/Blog";
// import React from "react";
// import Product from "./Product";


// function App() {
 

//   return (
//     <>
//     <div className="container">
//       <div className="topbar">
//         <div className="contact_info">
//           <span> +789346</span>
//           <span>contact@gmail.com</span>
//         </div>
//         <div className="social_icons">
//           <span>f</span>
//           <span>*</span>
//           <span>0</span>
//           <span>.</span>
//         </div>
//       </div>
//       <nav className="navbar">
//       <div className="logo">
//         Root<span>.</span>
//       </div>
//       <ul className="nav-links">
//         <li className="active">Home</li>
//         <li>About</li>
//         <li>SERVICES</li>
//         <li>CONTACT</li>
//       </ul>
//       </nav>
//       <section className="hero">
//         <div className="hero_section"></div>
//       </section>
//     </div> 

//  <Home/>

// <About/>
// <Services/>
// <Contact/>
// <Blog/>

//     <div>
//       <h1>Product List</h1>

//       <Product name="Laptop" price="50000" />
//       <Product name="Mobile" price="20000" />
//       <Product name="Headphones" price="1500" />
//     </div>

// export default App;


//     </>
//   );
// }

// export default App
// import { useState } from "react";
// function App()
// {
//   const [count, setCount]=useState(0);
//   return(
//     <div>
//       <h1>Counter:{count}</h1>
//       <button onClick={()=>setCount(count +1)}>Increment</button>
//       <button onClick={()=>setCount(count -1)}>deccrement</button>
//       <button onClick={()=>setCount(count (0))}>Reset</button>
//     </div>
//   );
// }
// export default App;
// import React,{useState}from "react";
// function App(){
//   const [color,setColor]=useState("white");
//   return(
//     <div style={{backgroundColor:color,padding:"50px"}}>
//       <h1>Color Changing Application</h1>
//       <button onClick={()=>setColor("red")}>Red</button>
//       <button onClick={()=>setColor("blue")}>Blue</button>
//       <button onClick={()=>setColor("green")}>Green</button>
//        <button onClick={()=>setColor("lavender")}>Lavender</button>
//     </div>
//   )
// }
// export default App;








// import {useState} from "react";
// function App(){
//   const [show, setShow]=useState(false);
//   return(
//     <div>
//       <input type={show?"text" :"password"}placeholder="Enter Password" />
//       <button onClick={()=>setShow(!show)}>{show ? "hide":"show"}</button>
//     </div>
//   )
// }
// export default App;
// import { useState } from "react";
// function App()
// {
//   const [name,setName]=useState("");
//   return(
//     <div>
//       <h2>onchange example</h2>
//       <input type="text"onChange={(e)=>{setName(e.target.value)}}placeholder="Enter your name: " />
//       <h3>hello{name}</h3>
//     </div>
//   )
// }
// export default App;





// 
// function App()
// {
//   function handleSubmit(e){
//     e.preventDEfault();
//     alert("form submitted successfully");
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="Enter your Name" />
//       <button type="submit">Submit</button>
//     </form>
//   )
// }
// export default App; 

// import React,{useState, useEffect} from "react";
// function App()
// {
//   const [count,setCount]=useState(0);
// useEffect(()=>{
//   document.title="Count :"+count;
// },[count]);
//   return(
//     <div>
//       <h2>Count:{count}</h2>
//       <button onClick={()=>setCount(count=1)}>
//         Click Me
//       </button>
//     </div>
//   );

// }
// export default App; 



// import React, { useState, useEffect } from "react";
// function App() {
//   const [laptop, setLaptop] = useState(0);
//   const [mobile, setMobile] = useState(0);
//  const [headphone, setHeadphone] = useState(0);
//  const [totalCount, set] = useState(0);
//   useEffect(() => {
//     document.title = "Laptop : " + laptop;
//   }, [laptop]);

//   useEffect(() => {
//     document.title = "Mobile : " + mobile;
//   }, [mobile]);
//   useEffect(() => {
//     document.title = "Headphone : " + headphone;
//   }, [headphone]);
//   return (
//     <div>
//       <h1>Product Details</h1>

//       <h3>Laptop</h3>
//       <h4>Quantity:  {laptop}</h4>
//       <button onClick={() => setLaptop(laptop + 1)}>
//         ADD
//       </button>
//       <button onClick={() => setLaptop(laptop - 1)}>
//         REMOVE
//       </button>
//       <h3>Mobile</h3>
//       <h4>Quantity : {mobile}</h4>
//       <button onClick={() => setMobile(mobile + 1)}>
//         ADD
//       </button>
//       <button onClick={() => setMobile(mobile - 1)}>
//         REMOVE
//       </button>
//       <h3>Headphone</h3>
//       <h4>Quantity: {headphone}</h4>
//       <button onClick={() => setHeadphone(headphone + 1)}>
//         ADD
//       </button>
//       <button onClick={() => setMobile(headphone - 1)}>
//         REMOVE
//       </button>
//     <h2>🛒 Cart Summary</h2>

//       <h4>Laptop: {laptop}</h4>
//       <h4>Mobile: {mobile}</h4>
//       <h4>Headphone: {headphone}</h4>

//       <h2>Total Cart Items: {totalCount}</h2>
//     </div>
    
    
//   );
// }

// export default App;
  // function App()
  // {
  //   const isLoggedIn=false;
  //   if(isLoggedIn)
  //   {
  //     return <h2>Welcome User!!!</h2>;
  //   }
  //   else{
  //     return <h2>Please Login..!!</h2>;
  //   }
  // }
  // export default App;

  // function App()
  // {
  //   const mark=85;
  //   if(mark<=90)
  //   {
  //     return <h3>Grade A</h3>;
  //   }
  //   else if (mark<=75){
  //    return <h3>Grade B</h3>; 
  //   }
  //   else if(mark<=50)
  //   {
  //     return <h3>Grade C</h3>;
  //   }
  //   else{
  //     return <h3>Fail</h3>;
  //   }
  // }
  // export default App;

// import { useState } from "react";

// function App() {
//   const [mark, setMark] = useState("");
//   const [result, setResult] = useState("");
//   function check() {
//     if (mark >= 90) {
//       setResult("Grade A");
//     } 
//     else if (mark >= 75) {
//       setResult("Grade B");
//     } 
//     else if (mark >= 50) {
//       setResult("Grade C");
//     } 
//     else {
//       setResult("Fail");
//     }
//   }
//   return (
//     <div>
//       <h2>Student Mark</h2>

//       Enter marks:
//       <input
//         type="number"
//         value={mark}
//         onChange={(e) => setMark(e.target.value)}
//       />
//       <button onClick={check}>Submit</button>
//       <h3>{result}</h3>
//     </div>
//   );
// }
// export default App;


// import { useState } from "react";
// function App() {
//   const [amount, setAmount] = useState("");
//   const [discount, setDiscount] = useState("");
//   function check() {
//     if (amount >= 5000) {
//       return "Discount 20%";
//     } 
//     else if (amount >= 3000) {
//       return "Discount 10%";
//     } 
//     else if (amount >= 1000) {
//       return "Discount 5%";
//     } 
//     else {
//       return "No Discount";
//     }
//   }
//   return (
//     <div>
//       <h2>Discount Details</h2>
//       Enter the amount:
//       <input
//         type="number"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />
//       <button></button>
//     </div>
//   );
// }
// export default App;


// import { useState } from "react";
// function App() {
//   const [password, setPassword] = useState("");
//   const [result, setResult] = useState("");
//   function checkPassword(password) {
//     return (
//       password.length >= 8 &&
//       /[A-Z]/.test(password) &&
//       /[a-z]/.test(password) &&
//       /[0-9]/.test(password) &&
//       /[@#$%&]/.test(password)
//     );
//   }
//   function check() {
//     if (checkPassword(password)) {
//       setResult("Strong Password");
//     } else {
//       setResult("Weak Password");
//     }
//   }
//   return (
//     <div>
//       <h2>Check Password</h2>
//       Enter the password:
//       <input
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button onClick={check}>Check</button>
//       <h3>{result}</h3>
//     </div>
//   );
// }
// export default App;


import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Login">mkLogin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
