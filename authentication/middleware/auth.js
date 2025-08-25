const jwt = require('jsonwebtoken');


function authMiddleware(req,res,next){
    const token = req.header("Authorization")?.split(" ")[1];
    if(!token) return res.status(401).json({error:"Access denied no token"});
    try {
        const decode =  jwt.verify(token,"secretKey123");
        req.user = decoded;
        next();
    } catch (error) {
        res.status(400).json({error:"Invalid token"});
    }
}

module.exports = authMiddleware;