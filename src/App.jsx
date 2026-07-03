import React from "react";
import Form from "./Components/Form";
import { useState } from "react";
import Preview from "./Components/Preview";


const App = () => {
  
  const [input, setInput] = useState({ name: '', password: '' })
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e, input) => {
    e.preventDefault();
    setSubmitted(true);
}
  const handleReset = () => {
    setInput({ name: "", password: "" });
    setSubmitted(false);
  };

  return (
    
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-green-200 to-green-500">

      <div className="flex gap-8">

        {/* Login Card */ }
        <div className="w-[420px] bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-center text-green-700">
            Login Form
          </h1>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Welcome Back 👋
          </p>

          <Form
            input={ input }
            setInput={ setInput }
            handleSubmit={ handleSubmit }
            handleReset={ handleReset }
          />
        </div>

        {/* Preview Card */ }
        <Preview input={ input } submitted={ submitted }
 />

      </div>

    </div>
  );
};

export default App;