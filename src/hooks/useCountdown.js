// client/src/hooks/useCountdown.js
import { useState, useEffect } from 'react';

// Target the next Sunday at midnight (start of the week)
const getNextWeeklyTarget = () => {
    const now = new Date();
    const target = new Date(now);
    
    // Set to the next Sunday (Sunday is day 0, Monday is day 1)
    target.setDate(now.getDate() + (7 - now.getDay()) % 7);
    
    // Set time to midnight (00:00:00)
    target.setHours(0, 0, 0, 0);
    
    // If today is Sunday and it's past midnight, target next Sunday
    if (target.getTime() < now.getTime()) {
        target.setDate(target.getDate() + 7);
    }
    
    return target.getTime();
};

const useCountdown = () => {
    const [targetTime, setTargetTime] = useState(getNextWeeklyTarget());
    const [countdown, setCountdown] = useState(targetTime - new Date().getTime());

    useEffect(() => {
        const interval = setInterval(() => {
            setCountdown(targetTime - new Date().getTime());
        }, 1000);

        return () => clearInterval(interval);
    }, [targetTime]);
    
    // Function to calculate days, hours, minutes, seconds from milliseconds
    const getCountdownValues = () => {
        if (countdown < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        
        const days = Math.floor(countdown / (1000 * 60 * 60 * 24));
        const hours = Math.floor((countdown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((countdown % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((countdown % (1000 * 60)) / 1000);
        
        return { days, hours, minutes, seconds };
    };

    return getCountdownValues();
};

export default useCountdown;