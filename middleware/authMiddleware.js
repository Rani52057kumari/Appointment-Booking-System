const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    const token = req.header('Authorization');
    
    if (!token) return res.status(401).json({ message: "No token, authorization denied" });

    try {
        const tokenString = token.startsWith('Bearer ') ? token.split(' ')[1] : token;
        const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
        req.user = decoded; // Isme user ki id save ho jaati hai
        next();
    } catch (err) {
        res.status(401).json({ message: "Token is not valid" });
    }
};