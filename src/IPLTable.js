import React, { useState, useEffect } from 'react';

function IPLTable() {
    const [data, setData] = useState([]);

    useEffect(() => {
        // API se data lene ka function
        fetch('https://my-json-server.typicode.com/FreSauce/json-ipl/data')
            .then(res => res.json())
            .then(json => {
                // Sorting logic: NRR (low to high)
                const sorted = json.sort((a, b) => a.NRR - b.NRR);
                setData(sorted);
            });
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1 style={{ textAlign: "center" }}>IPL 2022 Points Table</h1>
            <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead style={{ background: "#f4f4f4" }}>
                    <tr>
                        <th>Team</th>
                        <th>Matches</th>
                        <th>Won</th>
                        <th>Lost</th>
                        <th>NRR</th>
                        <th>Points</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((team) => (
                        <tr key={team.id} style={{ textAlign: "center" }}>
                            <td>{team.Team}</td>
                            <td>{team.Matches}</td>
                            <td>{team.Won}</td>
                            <td>{team.Lost}</td>
                            <td>{team.NRR}</td>
                            <td>{team.Points}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default IPLTable;