import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo data storage (in production, this would be a database)
const initialData = {
  superadmin: {
    email: 'superadmin@prepmaster.com',
    password: 'super123',
    name: 'Super Admin',
    role: 'superadmin'
  },
  admins: [
    {
      id: 1,
      email: 'admin@prepmaster.com',
      password: 'admin123',
      name: 'Demo Admin',
      instituteName: 'PrepMaster Coaching',
      phone: '9876543210',
      status: 'active',
      createdAt: '2025-01-15',
      createdBy: 'superadmin'
    }
  ],
  users: [
    {
      id: 1,
      email: 'student@demo.com',
      password: 'student123',
      name: 'Demo Student',
      phone: '9876543211',
      adminId: 1, // Belongs to admin with id 1
      status: 'active',
      createdAt: '2025-02-01'
    }
  ]
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('prepmaster_auth');
    return saved ? JSON.parse(saved) : null;
  });

  const [dataStore, setDataStore] = useState(() => {
    const saved = localStorage.getItem('prepmaster_data');
    return saved ? JSON.parse(saved) : initialData;
  });

  // Persist data changes
  useEffect(() => {
    localStorage.setItem('prepmaster_data', JSON.stringify(dataStore));
  }, [dataStore]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('prepmaster_auth', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('prepmaster_auth');
    }
  }, [currentUser]);

  // Super Admin Login
  const superAdminLogin = (email, password) => {
    if (email === dataStore.superadmin.email && password === dataStore.superadmin.password) {
      const user = { ...dataStore.superadmin, role: 'superadmin' };
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  // Admin Signup
  const adminSignup = (data) => {
    const existingAdmin = dataStore.admins.find(a => a.email === data.email);
    if (existingAdmin) {
      return { success: false, error: 'Email already registered' };
    }

    const newAdmin = {
      id: Date.now(),
      ...data,
      status: 'pending', // Needs super admin approval
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: 'self'
    };

    setDataStore(prev => ({
      ...prev,
      admins: [...prev.admins, newAdmin]
    }));

    return { success: true, message: 'Registration successful! Please wait for approval.' };
  };

  // Admin Login
  const adminLogin = (email, password) => {
    const admin = dataStore.admins.find(a => a.email === email && a.password === password);
    if (admin) {
      if (admin.status !== 'active') {
        return { success: false, error: 'Your account is pending approval' };
      }
      const user = { ...admin, role: 'admin' };
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  // User Login
  const userLogin = (email, password) => {
    const user = dataStore.users.find(u => u.email === email && u.password === password);
    if (user) {
      if (user.status !== 'active') {
        return { success: false, error: 'Your account is inactive' };
      }
      const userData = { ...user, role: 'user' };
      setCurrentUser(userData);
      return { success: true, user: userData };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  // Super Admin: Create Admin
  const createAdmin = (data) => {
    const existingAdmin = dataStore.admins.find(a => a.email === data.email);
    if (existingAdmin) {
      return { success: false, error: 'Email already exists' };
    }

    const newAdmin = {
      id: Date.now(),
      ...data,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: 'superadmin'
    };

    setDataStore(prev => ({
      ...prev,
      admins: [...prev.admins, newAdmin]
    }));

    return { success: true, admin: newAdmin };
  };

  // Super Admin: Update Admin
  const updateAdmin = (id, data) => {
    setDataStore(prev => ({
      ...prev,
      admins: prev.admins.map(a => a.id === id ? { ...a, ...data } : a)
    }));
    return { success: true };
  };

  // Super Admin: Delete Admin
  const deleteAdmin = (id) => {
    setDataStore(prev => ({
      ...prev,
      admins: prev.admins.filter(a => a.id !== id),
      users: prev.users.filter(u => u.adminId !== id) // Also delete users of this admin
    }));
    return { success: true };
  };

  // Admin: Create User
  const createUser = (data) => {
    if (currentUser?.role !== 'admin') {
      return { success: false, error: 'Unauthorized' };
    }

    const existingUser = dataStore.users.find(u => u.email === data.email);
    if (existingUser) {
      return { success: false, error: 'Email already exists' };
    }

    const newUser = {
      id: Date.now(),
      ...data,
      adminId: currentUser.id,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setDataStore(prev => ({
      ...prev,
      users: [...prev.users, newUser]
    }));

    return { success: true, user: newUser };
  };

  // Admin: Update User
  const updateUser = (id, data) => {
    setDataStore(prev => ({
      ...prev,
      users: prev.users.map(u => u.id === id ? { ...u, ...data } : u)
    }));
    return { success: true };
  };

  // Admin: Delete User
  const deleteUser = (id) => {
    setDataStore(prev => ({
      ...prev,
      users: prev.users.filter(u => u.id !== id)
    }));
    return { success: true };
  };

  // Get admins (for super admin)
  const getAdmins = () => dataStore.admins;

  // Get users for current admin
  const getUsersForAdmin = () => {
    if (currentUser?.role !== 'admin') return [];
    return dataStore.users.filter(u => u.adminId === currentUser.id);
  };

  // Logout
  const logout = () => {
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    dataStore,
    superAdminLogin,
    adminSignup,
    adminLogin,
    userLogin,
    createAdmin,
    updateAdmin,
    deleteAdmin,
    createUser,
    updateUser,
    deleteUser,
    getAdmins,
    getUsersForAdmin,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
