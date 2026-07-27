
import mongoose, {mongo, Schema} from 'mongoose'
import bcrypt from 'bcrypt'
const userSchema = new  Schema(
{
    userName:
    {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    email:
    {
        type: String,
        required: true,
        unique: true,
    },
    password:
    {
        type: String,
        required: true,
    },
    wathcHistory:
    [
        {
            type: Schema.Types.ObjectId,
            ref: 'Vedio'
        }
    ],
    fullName:
    {
        type: String,
        required: true

    },
    avatar:
    {
        type: String,  // url of cloundnary
        required: true
    },
    coverImage:
    {
        type: String,  // url of cloundnary
    },
    refreshToken:
    {
        type: String,
    }
}, { timeStamps: true }
)


userSchema.methods.isPasswordCorrect = async function(password)
{
    return await bcrypt.compare(this.password, password)
}

userSchema.pre('save', async function ()
{
    if(this.isModified("password"))
    {
        this.password = await bcrypt.hash(this.password, 10)
    }
})

export const User = mongoose.model('User', userSchema)
