

export class ApiError extends Error
{

    constructor(statusCode, message, stack, errors )
    {
        
        super(message)
        this.statusCode = statusCode
        this.message = message
        this.errors = errors
        this.data = null
        this.success = false
        

        Error.captureStackTrace(this, this.constructor)
    }
    
}