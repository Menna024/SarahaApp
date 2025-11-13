export const successResponse = (res, message, data, status = 200) => {
    return res.status(status).json({
        message,
        data
    });
};
