import {useState} from 'react'
import {supabase} from './supabaseClient'

export default function SignUp(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    const handleSignUp = async (e) => {
        e.preventDefault()
        const {data, error} = await supabase.auth.signUp({
            email,
            password
        })
        if (error) setMessage(error.message)
            else setMessage("Check your email for confirmation !")
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
    <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
      Create Account
    </h1>
    <p className="text-center text-gray-500 mb-8">
      Sign up to get started
    </p>

    <form className="space-y-5" onSubmit={handleSignUp}>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
      >
        Sign Up
      </button>
      {message && (
        <p className="mt-4 text-center text-sm text-green-600">
            {message}
        </p>
    )}
    </form>
    <div>Already have an account? <a href="/signin" className="text-blue-500 hover:underline">Sign in</a></div>
  </div>
</div>
    

    ) 
} 