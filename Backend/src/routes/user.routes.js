
import {Router} from 'express'
import {userRegister} from '../controllers/UserRegister.controllers.js'
import {uploader} from '../middelwares/multer.middleware.js'

const userRouter = Router()


userRouter.route('/register').post(uploader.fields(
[
    {
        name: 'avatar',
        maxCount: 1
    },
    {
        name: 'coverImage',
        maxCount: 1
    }
]
),userRegister)


export {userRouter} 