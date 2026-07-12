import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
interface SignupProps {
  onAuth: (user: any, token: string) => void;
}
function Signup({ onAuth }: SignupProps) {
  const [mobile, setMobile] = useState('');
   const [password, setPassword] = useState('');
   const [selectedImage, setSelectedImage] = useState<File | null>(null);
   const [error, setError] = useState('');
   const [loading, setLoading] = useState(false);

   const navigate = useNavigate();

   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (!file) return;
     setSelectedImage(file);
   };

   const loginHandler = async (e: React.FormEvent) => {
     e.preventDefault();
     setError('');
     setLoading(true);

     // Validate inputs
     if (!mobile || !password) {
       setError('Mobile number and password are required');
       setLoading(false);
       return;
     }

     const formData = new FormData();
     formData.append('mobile', mobile);
     formData.append('password', password);
     if (selectedImage) {
       formData.append('image', selectedImage);
     }

   try {
     const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8001/api';
     const response = await fetch(`${apiUrl}/users/signup`, {
         method: 'POST',
         body: formData,
     });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Signup failed');
        }

        alert('User signed up successfully');

        onAuth(data.user, data.token);
        setMobile('');
        setPassword('');
        setSelectedImage(null);
        navigate('/profile');

    }
    catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Signup failed. Please try again.';
      console.error('Signup error:', error);
      setError(errorMessage);
      alert(errorMessage);
    }
    finally {
      setLoading(false);
    }
}



   return (
     <div>
   <div className="flex items-center justify-center h-screen">

     <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-96"
     onSubmit={loginHandler}>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <label className="block text-gray-700 text-sm font-bold mb-2">
       Mobile Number
      </label>

      <input
       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
       type="tel"
       placeholder="Enter your mobile number"
       value={mobile}
       onChange={(e) => setMobile(e.target.value)}
       required
      />

      <label className="block text-gray-700 text-sm font-bold mb-2 mt-4">
       Password
      </label>
      <input
       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
       type="password"
       placeholder="Enter your password"
       value={password}
       onChange={(e) => setPassword(e.target.value)}
       required
      />

      <label className="block text-gray-700 text-sm font-bold mb-2 mt-4">
       Profile Image (Optional)
      </label>
      <input
       type='file'
       accept='image/*'
       className="mt-2"
       onChange={handleImageChange}
      />

       <button type='submit'
       className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 w-full disabled:opacity-50 disabled:cursor-not-allowed"
       disabled={loading}
       >
        {loading ? 'Signing up...' : 'Sign up'}
       </button>

           <p className="mt-4 text-sm text-gray-600 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-500 hover:text-blue-700 font-bold">
         Login
        </Link>
      </p>
     </form>
   </div>


     </div>
  )
}

export default Signup

