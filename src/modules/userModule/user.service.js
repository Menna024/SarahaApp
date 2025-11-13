export const getUserProfile = async (req, res) => {
    if (!req.user) {
        throw new Error("Unauthorized access", { cause: 401 });
    }

    const userId = req.user.id;
    const user = await UserModel.findById(userId);
    if (!user) {
        throw new Error("User not found", { cause: 404 });
    }
    return successResponse(res, "User profile retrieved successfully", user);


}

export const updateUser=async (req, res) => {
    const {name, phone}=req.body;
    const user = req.user;

    await userModel.updateUser(user._id, { name, phone });

    return successResponse(res, "User updated successfully");
}



export const softDeleteUser = async (req, res) => {
    const userId = req.user.id;
    const loggedInUser = req.user;

    let user = await UserModel.findById(userId);
    if (!user) {
        throw new Error("User not found", { cause: 404 });
    }
    if (loggedInUser.role !== 'admin' && loggedInUser.id !== userId) {
        throw new Error("Forbidden: You don't have permission to delete this user", { cause: 403 });
    }       
    user.isActive = false;
    user.deletedBy = loggedInUser.id;
    await user.save();  
    return successResponse(res, "User soft-deleted successfully");}

    export const restoreAccount = async(req, res) => {
    const userId = req.user.id;

    let user = await UserModel.findById(userId);
    if (!user) {
        throw new Error("User not found", { cause: 404 });
    }   
    user.isActive = true;
    user.deletedBy = null;
    await user.save();  
    return successResponse(res, "User account restored successfully");
}

export const hardDeleteUser = async (req, res) => {
    const userId = req.params.id;
    const loggedInUser = req.user;
    let user = await UserModel.findById(userId);
    if (!user) {
        throw new Error("User not found", { cause: 404 });
    }
    await UserModel.findByIdAndDelete(userId);
    return successResponse(res, "User hard-deleted successfully");
}
