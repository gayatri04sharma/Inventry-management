import jwt from 'jsonwebtoken'

export const protect  = (req,res,next)=>{
    try {
        // authorization header se token lena
        const authHeader = req.headers.authorization
        // console.log("authHeader :", authHeader)
        // check karo token present hai ya nhi 
        if(!authHeader || !authHeader.startsWith("Bearer")){
           return res.status(401).json({
            success:false,
            message:'Access Denied. No Token provided'
           })
        }
        // bearer k bad vala token extract karna 
        const token  = authHeader.slice(7).trim()
//         console.log("generated token :" , token)

//         console.log("Token exists:", Boolean(token));
// console.log("Token parts:", token?.split(".").length);

// console.log("Received token parts:", token?.split(".").length);
// console.log("Received token length:", token?.length);

        // jwt token verify
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        
        // decoded info req me add karo 
        req.user = decoded

        next()
    } catch (error) {
        console.log("JWT ERROR :", error.name, error.message)
        if(error.name === "TokenExpiredError")
        {
            return res.status(401).json({
                success:false,
                message:'Token Expires. please login again'
            })
        }
        if(error.name === "jsonWebTokenError"){
            return res.status(401).json({
                success:false,
                message:'Invalid Token'
            })
        }
        return res.status(500).json({
            success:false,
            message:'Authentication Failed'

        })
    }
}