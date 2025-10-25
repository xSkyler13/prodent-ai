import { useCallback, useState } from 'react';
import { z } from 'zod';

// Esquema Zod para login (exportado para reutilización)
export const loginSchema = z.object({
	// correo requerido y formato válido
	email: z.string().nonempty('El correo electrónico es obligatorio').email('Ingrese un correo electrónico válido'),
	// contraseña obligatoria
	password: z.string().nonempty('La contraseña es obligatoria'),
});

// Tipo derivado del esquema
export type LoginData = z.infer<typeof loginSchema>;

// Simulación de login (se mantiene igual)
const simulateLogin = (email: string, password: string) => new Promise<{ success: boolean }>((resolve, reject) => {
    setTimeout(() => {
        if (email === 'admin@demo.com' && password === 'wrongpassword') {
            reject(new Error('Correo o contraseña incorrectos'));
        } else {
            resolve({ success: true });
        }
    }, 800);
});

export const useLoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [globalError, setGlobalError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Handlers memoizados
    const handleSetEmail = useCallback((v: string) => setEmail(v), []);
    const handleSetPassword = useCallback((v: string) => setPassword(v), []);
    const toggleShowPassword = useCallback(() => setShowPassword((s) => !s), []);

    const clearFieldErrors = useCallback(() => {
        setEmailError('');
        setPasswordError('');
        setGlobalError('');
    }, []);

    const handleSubmit = useCallback(
        async (e?: React.FormEvent): Promise<void> => {
            if (e && typeof e.preventDefault === 'function') e.preventDefault();

            clearFieldErrors();

            // validar con zod
            const result = loginSchema.safeParse({ email, password } as LoginData);
            if (!result.success) {
                const { fieldErrors } = result.error.flatten();
                setEmailError(fieldErrors.email?.[0] ?? '');
                setPasswordError(fieldErrors.password?.[0] ?? '');
                return;
            }

            setLoading(true);
            try {
                await simulateLogin(email, password);
                setSuccess(true);
                setTimeout(() => setSuccess(false), 2000);
            } catch (err: unknown) {
                let msg = 'Error al iniciar sesión';
                if (err && typeof err === 'object') {
                    const possible = err as { message?: unknown };
                    if (typeof possible.message === 'string') msg = possible.message;
                }
                setGlobalError(msg);
            } finally {
                setLoading(false);
            }
        },
        [email, password, clearFieldErrors],
    );

    const reset = useCallback(() => {
        setEmail('');
        setPassword('');
        clearFieldErrors();
        setLoading(false);
        setSuccess(false);
        setShowPassword(false);
    }, [clearFieldErrors]);

    return {
        // state
        email,
        password,
        emailError,
        passwordError,
        globalError,
        loading,
        success,
        showPassword,
        // actions
        setEmail: handleSetEmail,
        setPassword: handleSetPassword,
        setShowPassword: setShowPassword,
        toggleShowPassword,
        handleSubmit,
        reset,
    };
};

export default useLoginForm;
