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

    return (


        <div>
            <form onSubmit={handleSubmit}>

                <h2 className="text-xl font-semibold text-gray-800">Student Registration</h2>
                <div>
                    <input

                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Student Name"
                    />

                </div>

                <div>

                    <input

                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                    />

                </div>

                <select name="course" value={formData.course} onChange={handleChange}>
                    <option value="">Select a course</option>
                    <option value="react">React</option>
                    <option value="javascript">JavaScript</option>
                </select>
                
                <div>

                <button className="bg-blue-500 text-white font-medium py-2 px-4 rounded hover:bg-blue-600 transition-colors" type="submit">
                    Submit
                </button>
                </div>

                <div>
                    {entries.map((entry, index) => (
                        <div key={index}>
                            <p>{entry.name}</p>
                            <p>{entry.email}</p>
                            <p>{entry.course}</p>
                        </div>
                    ))}
                </div>

            </form>
        </div>
    )
}

export default App