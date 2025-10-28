import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const ROLE_CACHE_KEY = 'user_role_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface RoleCache {
  isOrganizer: boolean;
  timestamp: number;
  userId: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isOrganizer: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOrganizer, setIsOrganizer] = useState(false);
  const checkingRoleRef = useRef(false);

  // Check cache for role
  const getRoleFromCache = useCallback((userId: string): boolean | null => {
    try {
      const cached = localStorage.getItem(ROLE_CACHE_KEY);
      if (!cached) return null;

      const cacheData: RoleCache = JSON.parse(cached);
      const now = Date.now();

      // Check if cache is valid and for the correct user
      if (
        cacheData.userId === userId &&
        now - cacheData.timestamp < CACHE_DURATION
      ) {
        return cacheData.isOrganizer;
      }

      // Cache expired or for different user
      localStorage.removeItem(ROLE_CACHE_KEY);
      return null;
    } catch (error) {
      console.error("Error reading role cache:", error);
      return null;
    }
  }, []);

  // Save role to cache
  const saveRoleToCache = useCallback((userId: string, isOrganizer: boolean) => {
    try {
      const cacheData: RoleCache = {
        isOrganizer,
        timestamp: Date.now(),
        userId,
      };
      localStorage.setItem(ROLE_CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error("Error saving role cache:", error);
    }
  }, []);

  const checkUserRole = useCallback(async (userId: string) => {
    // Prevent duplicate requests
    if (checkingRoleRef.current) {
      return;
    }

    // Check cache first
    const cachedRole = getRoleFromCache(userId);
    if (cachedRole !== null) {
      setIsOrganizer(cachedRole);
      setLoading(false);
      return;
    }

    checkingRoleRef.current = true;

    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "organizer")
        .maybeSingle();

      const isOrganizerRole = !!data;
      setIsOrganizer(isOrganizerRole);
      saveRoleToCache(userId, isOrganizerRole);
    } catch (error) {
      console.error("Error checking user role:", error);
      setIsOrganizer(false);
    } finally {
      setLoading(false);
      checkingRoleRef.current = false;
    }
  }, [getRoleFromCache, saveRoleToCache]);

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          checkUserRole(session.user.id);
        } else {
          setIsOrganizer(false);
          setLoading(false);
          localStorage.removeItem(ROLE_CACHE_KEY);
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        checkUserRole(session.user.id);
      } else {
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [checkUserRole]);

  return (
    <AuthContext.Provider value={{ user, session, loading, isOrganizer }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
