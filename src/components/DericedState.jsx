import { useState } from 'react';
export const DerivedState = () => {
    const [users, setusers] = useState([{name: 'Alice', age: 30},
    {name: 'Bob', age: 25}, 
    {name: 'Charlie', age: 35},
    {name: 'David', age: 28},]);

    console.log(users);
    const userCount =users.length;
    const averageAge = 
    (users.reduce((accum, curElem) => accum + curElem.age , 0) / userCount);
    return (
        <div className="main-div">
            <h1>Users List</h1>
            <ul>
                {users.map((curElem, index) => {
                    return (
                        <li key={index}>
                            {curElem.name} - {curElem.age} years old
                        </li>
                    );
                })}
            </ul>
            <p>Total Users: {userCount}</p>
            <p>Average Age: {averageAge}</p>
            </div>
    );
};