
import React, { useEffect, useState } from "react";
import API from "./api";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [gender, setGender] = useState("");
    const [limit, setLimit] = useState(10);
    const [offset, setOffset] = useState(0);
    const [total, setTotal] = useState(0);

    const getEmployees = async () => {

        try {
            const response = await API.get("create/get", {
    params: {
        search,
        gender,
        limit,
        offset
    }
});

            setEmployees(response.data.results);
            setTotal(response.data.count);

        } catch (error) {
            console.log(
                "GET API Error:",
                error.response?.data || error.message
            );
        }
    };

    useEffect(() => {
        getEmployees();
    }, [search, gender, limit, offset]);

    return (
        <div>

            <h1>Employee Management System</h1>

            <input
                type="text"
                placeholder="Search by name or city"
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setOffset(0);
                }}
            />

            <select
                value={gender}
                onChange={(e) => {
                    setGender(e.target.value);
                    setOffset(0);
                }}
            >
                <option value="">All Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
            </select>

            <h3>Total Employees: {total}</h3>

            {employees.length > 0 ? (

                employees.map((emp) => (
                    <div key={emp.id}>
                        <h3>{emp.name}</h3>
                        <p>Age: {emp.age}</p>
                        <p>Salary: {emp.salary}</p>
                        <p>City: {emp.city}</p>
                        <p>Gender: {emp.gender}</p>
                        <hr />
                    </div>
                ))

            ) : (
                <p>No employee records found.</p>
            )}

            <button
                onClick={() => setOffset(Math.max(0, offset - limit))}
                disabled={offset === 0}
            >
                Previous
            </button>

            {" "}Page {Math.floor(offset / limit) + 1}{" "}

            <button
                onClick={() => setOffset(offset + limit)}
                disabled={offset + limit >= total}
            >
                Next
            </button>

        </div>
    );
}

export default EmployeeList;
