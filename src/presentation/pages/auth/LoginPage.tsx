import React, { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useAuthStore } from '../../../presentation/stores/authStore';
import { useNavigate, Link } from 'react-router';

const LoginSchema = Yup.object().shape({
    correo: Yup.string().email('Formato no válido').required('Requerido'),
    password: Yup.string().required('Requerido')
});

export const LoginPage = () => {
    const { login, errorMessage, authenticated } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (authenticated) {
            navigate('/'); 
        }
    }, [authenticated, navigate]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900 text-slate-200">
            <div className="w-full max-w-md p-8 space-y-8 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700">
                
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">
                        Bienvenido
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                        Inicia sesión para gestionar tus reservaciones
                    </p>
                </div>

                {errorMessage && (
                    <div className="p-4 text-sm text-amber-200 bg-amber-900/50 border-l-4 border-amber-500 rounded-md">
                        <p>{errorMessage}</p>
                    </div>
                )}

                <Formik
                    initialValues={{ correo: '', password: '' }}
                    validationSchema={LoginSchema}
                    onSubmit={async (values, { setSubmitting }) => {
                        await login(values);
                        setSubmitting(false);
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="space-y-6">
                            <div>
                                <label htmlFor="correo" className="block mb-2 text-sm font-medium text-slate-300">
                                    Correo Electrónico
                                </label>
                                <Field 
                                    type="email" name="correo" id="correo" 
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors text-white placeholder-slate-500"
                                    placeholder="admin@hotel.com"
                                />
                                <ErrorMessage name="correo" component="div" className="mt-1 text-sm text-red-400" />
                            </div>

                            <div>
                                <label htmlFor="password" className="block mb-2 text-sm font-medium text-slate-300">
                                    Contraseña
                                </label>
                                <Field 
                                    type="password" name="password" id="password" 
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors text-white placeholder-slate-500"
                                    placeholder="••••••••"
                                />
                                <ErrorMessage name="password" component="div" className="mt-1 text-sm text-red-400" />
                            </div>

                            <button 
                                type="submit" disabled={isSubmitting}
                                className="w-full px-4 py-3 text-slate-900 bg-amber-500 rounded-lg hover:bg-amber-400 focus:ring-4 focus:ring-amber-500/50 transition-all font-bold shadow-lg shadow-amber-500/30 disabled:opacity-50"
                            >
                                {isSubmitting ? 'Verificando...' : 'Entrar al Sistema'}
                            </button>
                        </Form>
                    )}
                </Formik>

                <p className="text-sm text-center text-slate-400 mt-4">
                    ¿No tienes una cuenta?{' '}
                    <Link to="/auth/register" className="font-semibold text-amber-500 hover:text-amber-400 hover:underline transition-colors">
                        Regístrate aquí
                    </Link>
                </p>
            </div>
        </div>
    );
};