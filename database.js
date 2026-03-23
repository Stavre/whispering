import mongoose from 'mongoose';
import {checkPasswordStrength} from "./utils.js";
import bcrypt from "bcrypt";

mongoose.set('toJSON', {
    virtuals: true,
    transform: (doc, converted) => {
        delete converted.__id;
        delete converted.__v;
    }
});

const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: {
        type: String,
        required: [true, "password is required"],
        minlength: [8, "password must be at least 8 characters"],
        validate: {
            validator: checkPasswordStrength
        }
    }
})

userSchema.pre('save', async function () {
    const user = this;

    if (user.isModified('password')) {
        const salt = await bcrypt.genSalt(parseInt(process.env.SALT_ROUNDS));
        user.password = await bcrypt.hash(user.password, salt);
    }
})

userSchema.methods.comparePassword = async function (candidatePassword) {
    const user = this
    return await bcrypt.compare(candidatePassword, user.password)
}

const User = mongoose.model('User', userSchema);


const whisperSchema = mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId, ref: 'User'
    },
    message: String,
    creationDate: {
        type: Date,
        default: Date.now
    },
    updatedDate: {
        type: Date,
        default: Date.now
    }
})

const Whisper = mongoose.model('Whisper', whisperSchema);

export { User, Whisper };
