let requestCounts = {};
const LIMIT = 15;
const TIME_WINDOW = 60 * 1000; // 1 minute

function rateLimiter(req, res, next) {
    const ip = req.ip;
    if (!requestCounts[ip]) requestCounts[ip] = [];
    
    const currentTime = Date.now();
    requestCounts[ip] = requestCounts[ip].filter(t => currentTime - t < TIME_WINDOW);

    if (requestCounts[ip].length >= LIMIT) {
        return res.status(429).json({ error: "Too many requests, please try again later" });
    }

    requestCounts[ip].push(currentTime);
    next();
}

module.exports = rateLimiter;
