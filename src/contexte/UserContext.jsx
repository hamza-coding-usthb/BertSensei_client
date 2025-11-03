import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

const UserProvider = props => {
  const [user, setUser] = useState(() => {
    // Initialize state from localStorage on component mount
    try {
      const storedUser = localStorage.getItem('taskly_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      return null;
    }
  });

  const updateUser = user => {
    if (user) {
      localStorage.setItem('taskly_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('taskly_user');
    }
    setUser(user);
  };

  const value = {
    user,
    updateUser,
  };

  return (
    <UserContext.Provider value={value}>{props.children}</UserContext.Provider>
  );
};

const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export { UserProvider, useUser };