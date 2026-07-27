import React, { useEffect, useState } from 'react'
//import  './App.css'
import axios from 'axios'
function App() 
{
  const [userData, setUserData] = useState(
  {
    userName: '',
    fullName: '',
    email: '',
    password: '',
    coverImage: {},
    avatar: {}
  }
  )
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')



  const handleRegister = async () =>
  {
    setMsg('')
    setLoading(true)

    /* if(
      [userData.email, userData.password, userData.fullName, userData.userName].some(field => field?.trim() === "") | !userData.avatar.name | !userData.coverImage.name
    )
    {
      setMsg("All fields are required")
      setLoading(false)
      throw 'All fields are required'
    } */

    
    try 
    {
      const formData = new FormData()

      formData.append('userName', userData.userName)
      formData.append('fullName', userData.fullName)
      formData.append('email', userData.email)
      formData.append('password', userData.password)
      formData.append('avatar', userData.avatar)
      formData.append('coverImage', userData.coverImage)

      console.log("FormData:", [...formData.entries()]);
      
        const response = await fetch(`/api/v1/users/register`, 
          {
            method: 'POST',
            
            body: formData


          })  

        

        if(response) 
        {
          const jsonData = await response.json()


          setData(jsonData)


          console.log('json data in frontend',jsonData);
          
        }
        else
        {
          setMsg('There is an error while uploading image!')
        }

    } 
    catch (error) {
      setMsg('There is an unknown error like no internet connection!')
      console.log('Error in catch:',error);
      
    }

    setLoading(false)


  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
  <div className="w-full max-w-md bg-zinc-900 border border-red-600 rounded-2xl shadow-2xl p-8">

    <h1 className="text-3xl font-bold text-center text-red-500 mb-2">
      Create Account
    </h1>

    <p className="text-gray-400 text-center mb-8">
      Register to continue
    </p>

    <form 
    encType='multipart/form-data'
    className="space-y-5">

      {/* Username */}
      <div>
        <label className="block text-red-500 mb-2">Username</label>
        <input
          value={userData.userName}
          onChange={(e) => setUserData(prev => ({...prev, userName: e.target.value}))}
          type="text"
          placeholder="Enter username"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-red-500 transition"
        />
      </div>

      {/* Full Name */}
      <div>
        <label className="block text-red-500 mb-2">Full Name</label>
        <input
          value={userData.fullName}
          onChange={(e) => setUserData(prev => ({...prev, fullName: e.target.value}))}
          type="text"
          placeholder="Enter full name"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-red-500 transition"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-red-500 mb-2">Email</label>
        <input
          value={userData.email}
          onChange={(e) => setUserData(prev => ({...prev, email: e.target.value}))}
          type="email"
          placeholder="Enter email"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-red-500 transition"
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-red-500 mb-2">Password</label>
        <input
          value={userData.password}
          onChange={(e) => setUserData(prev => ({...prev, password: e.target.value}))}
          type="password"
          placeholder="Enter password"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-red-500 transition"
        />
      </div>

      {/* Avatar */}
      <div>
        <label className="block text-red-500 mb-2">Avatar</label>
        <input
          onChange={(e) => setUserData(prev => ({...prev, avatar: e.target.files[0]}))}
          type="file"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg text-gray-300 file:bg-red-600 file:text-white file:border-none file:px-4 file:py-2 file:mr-4 file:cursor-pointer cursor-pointer"
        />
      </div>

      {/* Cover Image */}
      <div>
        <label className="block text-red-500 mb-2">Cover Image</label>
        <input
          onChange={(e) => setUserData(prev => ({...prev, coverImage: e.target.files[0]}))}
          type="file"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg text-gray-300 file:bg-red-600 file:text-white file:border-none file:px-4 file:py-2 file:mr-4 file:cursor-pointer cursor-pointer"
        />
      </div>

      {/* Button */}
      <button
        onClick={(e) => (e.preventDefault(), handleRegister())}
        type="submit"
        disabled={loading}
        className={`w-full transition duration-300  font-semibold py-3 rounded-lg mt-4 ${loading ? 'bg-gray-500 text-black/50 line-through ' : 'bg-red-600 hover:bg-red-700 text-white'}`}
      >
        Register
      </button>

      {
        msg.length && !loading > 0 &&
        <div>
          <div className='flex justify-center'>
            <div className='text-2xl italic font-bold text-red-700 '>
              {msg}
            </div>
          </div>
        </div>
      }

      {
        loading &&
        <div>
          <div className='flex justify-center'>
            <div >
              <div className='rounded-full animate-spin border-2 border-b-red-600 w-12 h-12 '>

              </div>
              <div className='flex justify-center'>
                <div className='text-black font-bold italic '>
                  Registering...
                </div>
              </div>
            </div>
          </div>
        </div>
      }

    </form>

  </div>
</div>
  )
}

export default App