
import React, { useState } from "react";
import API from "./api";

function AddEmployee() {

    const [formData, setFormData] = useState({
        name: "",
        age: "",
        salary: "",
        city: "",
        gender: "other"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
    "create",
    [{
        ...formData,
        age: Number(formData.age),
        salary: Number(formData.salary)
    }]
);

            alert(response.data.message);

            setFormData({
                name: "",
                age: "",
                salary: "",
                city: "",
                gender: "other"
            });

        } catch (error) {
            console.log("Error:", error.response?.data || error.message);
            alert("Employee creation failed");
        }
    };

    return (
        <div>
            <h2>Add Employee</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Employee Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="age"
                    placeholder="Employee Age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="salary"
                    placeholder="Employee Salary"
                    value={formData.salary}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="city"
                    placeholder="Employee City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>

                <br /><br />

                <button type="submit">
                    Add Employee
                </button>

            </form>
        </div>
    );
}

export default AddEmployee;
