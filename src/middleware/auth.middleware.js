export const authMiddleware = ({activation = true}) => {
    return (req, res, next) => {    
    const token = req.headers.Authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }   

           let secretKey;
    if (user.role === 'admin') {
        secretKey = process.env.JWT_SECRET_ADMIN;
    }
    else {
        secretKey = process.env.JWT_SECRET_USER;
    }

    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: "Invalid token" });
        }

        req.user = decoded;
        next();
    });
    }
}

    export const isActive=()=>{
            return async (req, res, next) => {

                if(!user.isActive){
                    return res.status(403).json({ message: "Account is deactivated" });
                }
                next();
            }
       
    }

const decodeToken = async (authorization, tokenType = 'access', next) => {
  try {
    if (!authorization) {
      return next(new Error('Please send token', { cause: 401 }));
    }

    const token = authorization.split(' ')[1];
    if (!token) {
      return next(new Error('Invalid bearer key', { cause: 401 }));
    }

    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    let signature = '';
    switch (tokenType) {
      case 'access':
        signature = process.env.ACCESS_SIGNATURE;
        break;
      case 'refresh':
        signature = process.env.REFRESH_SIGNATURE;
        break;
    }

    const data = jwt.verify(token, signature);
    if (!data?.id) {
      return next(new Error('User not found', { cause: 404 }));
    }

    const user = await User.findById(data.id);
    if (!user) {
      return next(new Error('User not found', { cause: 404 }));
    }

    return {user,decoded:data} ;
  } catch (error) {
    return next(error);
  }
};

export const auth =()=>{
    return async (req, res, next) => {
        const { Authorization } = req.headers.authorization;
        const {user,decoded} = await decodeToken({Authorization, next});  

        req.user = result.user;
        req.decoded = result.decoded;
        next();
    }
}