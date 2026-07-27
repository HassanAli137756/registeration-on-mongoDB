



export const asyncHandler = (fn) =>
    
{
    return async (req, res) =>
        {
            
            try 
            {
                await fn(req, res)
                console.log('successfully ran fn');
                
                
                
                
            } 
            catch(error) 
            {
                console.log('There is an error in catch block', error)    
                throw error
            }
        }
}


