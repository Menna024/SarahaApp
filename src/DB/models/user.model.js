import { Schema,Model,model } from "mongoose";

let Role= {
    USER: 'user',
    ADMIN: 'admin'
};

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        set(password) {
            return bcrypt.hashSync(password, 10);
        },
        get(password){
            return password
        }
    },
    changedCredentialsAt: Date,
    isActive:{
        type: Boolean,
        default: true 
    },
    deletedBy:{
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
    oldPasswords: [{
        type: String,
    }],
    phone:{
        type: String,
        required: false
    },
    role:
    {
        type: String,
        enum: Object.values(Role),
        required: true,
        default: Role.USER
    },
    otp:{
        type: String
    },
    confirmed: {
        type: Boolean,
        default: false
    }
  },
  {
    timestamps: true,
    strictPopulate: false,
    toJSON: {
        getters: true
    }
  }
);

const UserModel = model("User", userSchema);
export default UserModel;
