
import { useState } from "react";
import "./App.css";
import axios from "axios"

function App() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [salary, setSalary] = useState("");
    const [city, setCity] = useState("");
    const [gender, setGender] = useState("");

    const baseUrl = import.meta.env.VITE_BASE_URL;

    const handleSubmit =async () => {

        const posturl = baseUrl + "/employee/create";

        const payload = {
            name: name,
            age: Number(age),
            salary: Number(salary),
            city: city,
            gender: gender
        };

        try{
            const res = await axios.post(posturls,payload)
            console.log()

        }catch(err){
            console.log(err)

        }

        
    };

    return (
        <div>

            <h1>Employee</h1>

            <div>
                <input
                    type="text"
                    placeholder="Enter your name"
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Enter your age"
                    onChange={(e) => setAge(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Enter your salary"
                    onChange={(e) => setSalary(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter your city"
                    onChange={(e) => setCity(e.target.value)}
                />
            </div>

            <select onChange={(e) => setGender(e.target.value)}>
                <option value="">--select--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="others">Others</option>
            </select>

            <br /><br />

            <button type="button" onClick={handleSubmit}>
                Submit
            </button>

        </div>
    );
}

export default App;
