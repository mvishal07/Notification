import React, { useEffect, useState } from "react";



function Notification({ userId }) {
    const [notifications, setNotifications] = useState([]);


    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetchNotifications(userId);
                setNotifications(res.data);
            } catch (err) {
                console.error("Error fetching notifications", err);
            }
        };


        load();
        const interval = setInterval(load, 5000); 
        return () => clearInterval(interval);
    }, [userId]);


    return (
        <div>
            <h2>Notifications</h2>
            {notifications.length === 0 ? (
                <p>No notifications</p>
            ) : (
                <ul>
                    {notifications.map((n) => (
                        <li key={n._id}>
                            <strong>{n.type}</strong>: {n.content} <em>({new Date(n.timestamp).toLocaleString()})</em>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}


export default Notification;