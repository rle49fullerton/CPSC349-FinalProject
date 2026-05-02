import { useState, useEffect } from "react";
import './GoalTracker.css';

function GoalTracker({ goal, countDownDate, onDeleteGoal }) {
    const [time, setTime] = useState(0);
    const [expired, setExpired] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = countDownDate.getTime() - now;
            
            if (distance < 0) {
                clearInterval(interval);
                setExpired(true);
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            setTime({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(interval);
    }, [countDownDate]);

    return (
        <div className="goal-tracker">
            {expired ? (
                <p>{goal} has been reached!</p> 
            ) : (
                <p>{goal}: {time.days}d {time.hours}h {time.minutes}m {time.seconds}s</p> 
            )}
            <button className="goal-delete" onClick={onDeleteGoal}>Delete</button>
        </div>
    );
}

export default GoalTracker;