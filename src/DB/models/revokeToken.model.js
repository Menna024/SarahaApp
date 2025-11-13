

 const revokeTokenSchema = new Schema({
    jwt: {
        type: String,
        required: true,
        unique: true
    },
    expireIn: {
        type: Date,
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
}, {
    timestamps: true
});

export const RevokeTokenModel = mongoose.model('RevokeToken', revokeTokenSchema);