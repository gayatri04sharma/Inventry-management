
export const authorizeRole = (...allowedRole)=>{
   return(req,res,next)=>{
    try {
        if(!req.user){
            return res.status(401).json({
               success : false,
               message:"Authentication required"
            })
        }
        if(!allowedRole.includes(req.user.role)){
            return res.status(403).json({
                success:false,
                message : "Access denied. you don't have permission"
            })
        }
        next()
    } catch (error) {
        console.error("Authorization error", error)
        return res.status(500).json({
            success:false,
            message: "internal Server Error "
        })
    }
   }
}