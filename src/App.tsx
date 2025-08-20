import React, { useState } from 'react';

interface User {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  company: string;
  isAgency: boolean;
}

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'signup' | 'login' | 'settings'>('welcome');
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<User>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    company: '',
    isAgency: false
  });

  const handleInputChange = (field: keyof User, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreateAccount = () => {
    // Simulate account creation
    setUser(formData);
    setCurrentScreen('settings');
  };

  const handleLogin = () => {
    // Simulate login
    setUser({
      fullName: 'Marry Doe',
      email: 'Marry@Gmail.Com',
      phone: '',
      password: '',
      company: '',
      isAgency: false
    });
    setCurrentScreen('settings');
  };

  const WelcomeScreen = () => (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 max-w-sm mx-auto">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-lg">1</span>
        </div>
      </div>
      
      <div className="w-full space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to PopX</h1>
          <p className="text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={() => setCurrentScreen('signup')}
            className="w-full bg-purple-600 text-white py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Create Account
          </button>
          
          <button
            onClick={() => setCurrentScreen('login')}
            className="w-full bg-purple-200 text-purple-700 py-4 rounded-lg font-medium hover:bg-purple-300 transition-colors"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );

  const SignupScreen = () => (
    <div className="min-h-screen bg-gray-50 p-6 max-w-sm mx-auto">
      <div className="pt-8 pb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Create your PopX account
        </h1>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-purple-600 text-sm font-medium mb-2">
            Full Name*
          </label>
          <input
            type="text"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-purple-600 text-sm font-medium mb-2">
            Phone number*
          </label>
          <input
            type="tel"
            placeholder="Marry Doe"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-purple-600 text-sm font-medium mb-2">
            Email address*
          </label>
          <input
            type="email"
            placeholder="Marry Doe"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-purple-600 text-sm font-medium mb-2">
            Password*
          </label>
          <input
            type="password"
            placeholder="Marry Doe"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-purple-600 text-sm font-medium mb-2">
            Company name
          </label>
          <input
            type="text"
            placeholder="Marry Doe"
            value={formData.company}
            onChange={(e) => handleInputChange('company', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <div className="py-4">
          <p className="text-purple-600 text-sm font-medium mb-3">
            Are you an Agency?*
          </p>
          <div className="flex space-x-6">
            <label className="flex items-center">
              <input
                type="radio"
                name="agency"
                checked={formData.isAgency === true}
                onChange={() => handleInputChange('isAgency', true)}
                className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
              />
              <span className="ml-2 text-gray-700">Yes</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="agency"
                checked={formData.isAgency === false}
                onChange={() => handleInputChange('isAgency', false)}
                className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
              />
              <span className="ml-2 text-gray-700">No</span>
            </label>
          </div>
        </div>
        
        <button
          onClick={handleCreateAccount}
          className="w-full bg-purple-600 text-white py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors mt-8"
        >
          Create Account
        </button>
      </div>
    </div>
  );

  const LoginScreen = () => (
    <div className="min-h-screen bg-gray-50 p-6 max-w-sm mx-auto flex flex-col justify-center">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Signin to your PopX account
        </h1>
        <p className="text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-purple-600 text-sm font-medium mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-purple-600 text-sm font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        
        <button
          onClick={handleLogin}
          className="w-full bg-gray-400 text-white py-4 rounded-lg font-medium hover:bg-gray-500 transition-colors mt-8"
        >
          Login
        </button>
      </div>
    </div>
  );

  const SettingsScreen = () => (
    <div className="min-h-screen bg-gray-50 p-6 max-w-sm mx-auto">
      <div className="pt-8 pb-6">
        <h1 className="text-xl font-bold text-gray-700 mb-8">Account Settings</h1>
        
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center mb-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/image.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {user?.fullName || 'Marry Doe'}
              </h2>
              <p className="text-gray-600 text-sm">
                {user?.email || 'Marry@Gmail.Com'}
              </p>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam
          </p>
        </div>
        
        <button
          onClick={() => {
            setCurrentScreen('welcome');
            setUser(null);
            setFormData({
              fullName: '',
              email: '',
              phone: '',
              password: '',
              company: '',
              isAgency: false
            });
          }}
          className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-red-600 transition-colors mt-8"
        >
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {currentScreen === 'welcome' && <WelcomeScreen />}
      {currentScreen === 'signup' && <SignupScreen />}
      {currentScreen === 'login' && <LoginScreen />}
      {currentScreen === 'settings' && <SettingsScreen />}
    </div>
  );
};

export default App;