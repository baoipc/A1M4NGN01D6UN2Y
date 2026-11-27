import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import { ALLOWED_EMAILS } from '../data/allowedEmails';

interface UserInfo {
  email: string;
  name: string;
  picture: string;
}

interface AuthContextType {
  user: UserInfo | null;
  permissions: string[];
  loading: boolean;
  error: string;
  signOut: () => void;
  checkPermission: (section: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    initializeGoogleAPI();
  }, []);

  const initializeGoogleAPI = () => {
    // Load Google Sign-In
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Tạo callback global
    (window as any).handleSignIn = handleSignIn;
    (window as any).handleSignOut = handleSignOut;

    // Kiểm tra nếu đã đăng nhập trước đó
    ['user', 'permissions', 'googleToken'].forEach((k) => localStorage.removeItem(k));

    setLoading(false);
  };

  const handleSignIn = async (response: any) => {
    try {
      setError('');
      const userinfo = parseJwt(response.credential);

      const userObj = {
        email: userinfo.email,
        name: userinfo.name,
        picture: userinfo.picture
      };

      setUser(userObj);

      // Kiểm tra quyền từ Google Sheets
      await checkUserPermissions(userinfo.email, response.credential);

    } catch (err) {
      console.error('Sign in error:', err);
      setError('Lỗi đăng nhập');
    }
  };

  const checkUserPermissions = async (email: string, _token: string) => {
    const allowed = ALLOWED_EMAILS.includes(email.toLowerCase());
    if (allowed) {
      setPermissions(['forms']);
    } else {
      setError('Email của bạn không có quyền truy cập');
      setPermissions([]);
      setUser(null);
    }
  };

  const handleSignOut = () => {
    setUser(null);
    setPermissions([]);
    setError('');
    localStorage.removeItem('user');
    localStorage.removeItem('permissions');
    localStorage.removeItem('googleToken');
    (window as any).google?.accounts?.id?.disableAutoSelect?.();
  };

  const parseJwt = (token: string) => {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  };

  const checkPermission = (section: string): boolean => {
    if (!user) return false;
    // Các section free không cần kiểm tra quyền
    if (['members', 'recognition'].includes(section)) return true;
    // Các section khác cần kiểm tra
    return true;
  };

  const signOut = () => {
    handleSignOut();
  };

  return (
    <AuthContext.Provider value={{ user, permissions, loading, error, signOut, checkPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}