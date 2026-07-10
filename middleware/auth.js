const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    // récupérer le header Authorization
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        message: "No token provided",
      });
    }
    // récupérer uniquement le token
    // Format:
    // Bearer token

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        message: "Invalid token format",
      });
    }
    // vérifier le token

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // envoyer les infos utilisateur au controller
    req.user = decoded;
    // continuer vers la route

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = auth;

// const jwt=require("jsonwebtoken");

// module.exports=(req,res,next)=>{

// const token = req.headers.authorization;

// if(!token){
//     return res.status(401).json({
//     message:"Access denied"
//     });
// }

// try{
//     const verified=jwt.verify(
//     token.split(" ")[1],
//     process.env.JWT_SECRET
// );

// req.user=verified;

// next();

// }catch(error){
//     res.status(401).json({
//     message:"Invalid token"
// });
// }
// };
