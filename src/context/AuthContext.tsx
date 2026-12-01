import { Session, User } from "@supabase/supabase-js";
import { 
    createContext, 
    PropsWithChildren, 
    useContext, 
    useEffect, 
    useMemo, 
    useState 
} from "react";
import { supabase } from "../lib/supabase";
import type { RegistrationForm } from "../schema/registrationSchema";
import type { AuthenticationForm } from "../schema/authenticationSchema";

type AuthContextType = {
    session: Session | null;
    user: User | null;
    isLoading: boolean;
    LogIn: (authentication: AuthenticationForm) => Promise<void>;
    SignUp: (registration: RegistrationForm) => Promise<void>;
    SignOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        supabase.auth.getSession().then(({ data, error }) => {
            if (!isMounted) return;
            if (error) console.warn("Session restore failed: ", error.message);
            setSession(data.session ?? null);
            setIsLoading(false);
        });
        const {data: { subscription }, } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            setSession(nextSession);
            setIsLoading(false);        
        });
        return () => {
            isMounted = false;
            subscription.unsubscribe();
        };
    }, []);

    const LogIn: AuthContextType["LogIn"] = async (authentication) => {
        const { error } = await supabase.auth.signInWithPassword({ 
            email: authentication.email.trim(),
            password: authentication.passWord,
        });
        if(error) throw error;
    };

    const SignUp: AuthContextType["SignUp"] = async (registration) => {
        const { error } = await supabase.auth.signUp({ 
            email: registration.email.trim(),
            password: registration.passWord,
            options: {
                data: {
                    username: registration.userName.trim(),
                    first_name: registration.firstName.trim(),
                    last_name: registration.lastName.trim(),
                    phone_number: registration.phoneNumber,
                    date_of_birth: registration.dateOfBirth?.toISOString() ?? null,
                },
            },
        });
        if(error) throw error;
    };

    const SignOut = async () => {
        const { error } = await supabase.auth.signOut();
        if(error) throw error;
    };

    const value = useMemo(() => ({
        session,
        user: session?.user ?? null,
        isLoading,
        LogIn,
        SignUp,
        SignOut,
    }), [session, isLoading]);

    return<AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if(!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}
