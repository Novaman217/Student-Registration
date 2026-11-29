import React, { useState } from 'react'

const App = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
    });

    const [errors, setErrors] = useState({});
    const [entries, setEntries] = useState([]);


    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required.";
        if (!formData.email.includes("@")) newErrors.email = "Enter a valid email.";
        if (!formData.course) newErrors.course = "Choose a course.";
        return newErrors;
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setEntries((prev) => [...prev, formData]);
        setFormData({ name: "", email: "", course: "" });
        setErrors({});
    };




    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }


    const inputStyle = "w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-cyan-300"



    return (


        <div className="min-h-screen bg-red-200 p-6">
            <form onSubmit={handleSubmit}  className="max-w-md mx-auto bg-black p-6 rounded-lg shadow-md flex flex-col gap-4">

                <h2 className="text-xl font-semibold text-cyan-800">Student Registration</h2>

                <div>
                    <input
                        className={inputStyle}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Student Name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>

                    <input
                        className={inputStyle}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <select className={inputStyle} name="course" value={formData.course} onChange={handleChange}>
                    <option className="bg-black" value="">Select a course</option>
                    <option className="bg-black" value="react">React</option>
                    <option className="bg-black" value="javascript">JavaScript</option>
                    <option className="bg-black" value="Python">Python</option>
                    <option className="bg-black" value="typescript">TypeScript</option>
                </select>

                <div>

                    <button className="bg-blue-500 text-white font-medium py-2 px-4 rounded hover:bg-blue-600 transition-colors" type="submit">
                        Submit
                    </button>
                </div>

                <div className="max-w-4xl mx-auto flex flex-wrap gap-4 mt-8">
                    {entries.map((entry, index) => (
                        <div key={index} className="relative w-60 bg-white border border-gray-200 p-4 rounded-lg shadow-sm">


                            <p className="font-semibold text-gray-800 pr-6">{entry.name}</p>
                            <p className="text-sm text-gray-600">{entry.email}</p>
                            <p className="inline-block mt-2 text-xs font-medium bg-stone-300 text-blue-800 px-2 py-1 rounded capitalize">{entry.course}</p>
                        </div>
                    ))}
                </div>

            </form>
        </div>
    )
}

export default App