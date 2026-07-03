const Preview = ({ input, submitted }) => {
    return (
        <div className="w-[350px] bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-4">Preview</h2>

            <p><strong>Name:</strong> { input.name || "Not Entered" }</p>
            <p><strong>Password:</strong> { input.password || "Not Entered" }</p>

            { submitted && (
                <p className="mt-5 text-green-600 font-bold text-lg">
                    ✅ Form Submitted Successfully
                </p>
            ) }
        </div>
    );
};

export default Preview;