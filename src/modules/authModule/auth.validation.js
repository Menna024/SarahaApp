import joi from 'joi';

export const loginSchema={
    body:joi.object({
        email:joi.string().email().required(),
        password:joi.string().min(6).required()
    }).required()
}

export const signupSchema = {
    body:joi.object({
        name:joi.string().min(2).max(100).required(),
        email:joi.string().email(
            {
                minDomainSegments: 2,
                tlds: { allow: ['com', 'net', 'org'] }
            }
        ).required(),
        password:joi.string().min(6).required(),
        confirmPassword:joi.string().valid(joi.ref('password')).required()  
    }).required()
}