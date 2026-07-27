
import {v2 as cloudinary} from 'cloudinary'
import fs from 'fs'



cloudinary.config(
{
    cloud_name: 'jdcjxvhd',
    api_key: '568311171828831',
    api_secret: 'sqPU2N0aaJup84i4uc1yHOFcWSs'
}
)



const uploadOnCloundinary = async (localSavedFile) =>
{
    try 
    {
        if(!localSavedFile) return null

        const response = await cloudinary.uploader.upload(localSavedFile,
            {
                
                resource_type: 'auto'
            }
        )

        console.log('file is successfully upload with name:', response.original_filename);

        fs.unlinkSync(localSavedFile)

        return response
        
    } 
    catch(error) 
    {
        console.log("Error in catch of uploadOnCloundinary", error);
        
        if(localSavedFile)
        {
            fs.unlinkSync(localSavedFile)
        }
        return null
    }
}


export {uploadOnCloundinary}