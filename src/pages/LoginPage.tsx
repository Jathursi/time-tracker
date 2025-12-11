import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
const { loginEmail, registerEmail, loginGoogle } = useAuth();
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

return ( <div className="min-h-screen flex items-center justify-center bg-gray-100"> <div className="p-6 bg-white rounded shadow space-y-4 w-full max-w-sm"> <h2 className="text-xl font-bold">Login / Register</h2>
<input type="email" placeholder="Email" className="border p-2 w-full rounded" value={email} onChange={e=>setEmail(e.target.value)} />
<input type="password" placeholder="Password" className="border p-2 w-full rounded" value={password} onChange={e=>setPassword(e.target.value)} /> <div className="flex justify-between space-x-2">
<button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition flex-1" onClick={()=>loginEmail(email,password)}>Login</button>
<button className="bg-green-500 text-white p-2 rounded hover:bg-green-600 transition flex-1" onClick={()=>registerEmail(email,password)}>Register</button> </div> <button className="bg-red-500 text-white p-2 rounded hover:bg-red-600 w-full" onClick={loginGoogle}>Login with Google</button> </div> </div>
);
};
export default LoginPage;
