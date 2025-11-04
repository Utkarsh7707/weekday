function solution(D) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const result = {};

    // Initialize all days as null
    for (let d of days) result[d] = null;

    // Step 1: Map dates to corresponding weekdays
    for (let date in D) {
        const jsDay = new Date(date).getDay();
        const day = days[jsDay === 0 ? 6 : jsDay - 1]; // Sunday fix
        result[day] = (result[day] || 0) + D[date];
    }

    // Step 2: Fill missing days using interpolation (use floor to match expected)
    for (let i = 0; i < 7; i++) {
        if (result[days[i]] === null) {
            // Find previous non-null
            let prev = (i - 1 + 7) % 7;
            while (result[days[prev]] === null) prev = (prev - 1 + 7) % 7;

            // Find next non-null
            let next = (i + 1) % 7;
            let gap = 1;
            while (result[days[next]] === null) {
                next = (next + 1) % 7;
                gap++;
            }

            // Linear interpolation using floor (not round)
            const prevVal = result[days[prev]];
            const nextVal = result[days[next]];
            const step = (nextVal - prevVal) / (gap + 1);
            result[days[i]] = Math.floor(prevVal + step * 1);
        }
    }

    return result;
}

module.exports = solution;
