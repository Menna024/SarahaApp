const dataMethods = [
    'body',
    'params',
    'query'
];

export const validation =(schema)=>
{
    return (req,res,next)=>
    {
        const errors = [];
        dataMethods.forEach((method) => {
            const { error } = schema[method].validate(req[method]);
            if (error) {
                errors.push({ [method]: error.details });
            }
        });
        if (errors.length) {
            return res.status(400).json({ errors });
        }
        next();
    }
}