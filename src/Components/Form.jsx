import React from "react";
import { handleInput } from "./handle";

const Form = ({ input, setInput, handleSubmit, handleReset }) => {
    return (
        <div className="flex flex-col gap-5">

            <form
                onSubmit={ (e) => handleSubmit(e, input) }
                className="flex flex-col gap-5"
            >

                <input
                    type="text"
                    name="name"
                    value={ input.name }
                    onChange={ (e) => handleInput(e, input, setInput) }
                    placeholder="Enter Username"
                    className="w-full p-3 rounded-lg border"
                />

                <input
                    type="password"
                    name="password"
                    value={ input.password }
                    onChange={ (e) => handleInput(e, input, setInput) }
                    placeholder="Enter Password"
                    className="w-full p-3 rounded-lg border"
                />

                <div className="flex gap-4">

                    <button
                        type="submit"
                        className="flex-1 bg-green-600 text-white py-3 rounded-lg"
                    >
                        Submit
                    </button>

                    <button
                        type="button"
                        onClick={ handleReset }
                        className="flex-1 bg-red-500 text-white py-3 rounded-lg"
                    >
                        Reset
                    </button>

                </div>
            </form>
        </div>
    );
};

export default Form;