import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router';
import { registerAction } from '../../../core/actions/security/auth/register.action';

const RegisterSchema = Yup.object().shape({
    nombre: Yup.string().required('El nombre es obligatorio').min(3, 'Mínimo 3 caracteres'),
    correo: Yup.string().email('Formato no válido').required('El correo es obligatorio'),
    password: Yup.string().required('La contraseña es obligatoria').min(6, 'Mínimo 6 caracteres')
});

export const RegisterPage = () => {
    const navigate = useNavigate();
    const [apiError, setApiError] = useState<string | undefined>();
    const [successMessage, setSuccessMessage] = useState<string | undefined>();

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900 text-slate-200">
            <div className="w-full max-w-md p-8 space-y-6 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700">
                
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">
                        Crear Cuenta
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                        Crea tu cuenta para comenzar a reservar
                    </p>
                </div>

                {apiError && (
                    <div className="p-4 text-sm text-amber-200 bg-amber-900/50 border-l-4 border-amber-500 rounded-md">
                        <p>{apiError}</p>
                    </div>
                )}

                {successMessage && (
                    <div className="p-4 text-sm text-green-200 bg-green-900/50 border-l-4 border-green-500 rounded-md">
                        <p>{successMessage}</p>
                    </div>
                )}

                <Formik
                    initialValues={{ nombre: '', correo: '', password: '' }}
                    validationSchema={RegisterSchema}
                    onSubmit={async (values, { setSubmitting, resetForm }) => {
                        setApiError(undefined);
                        setSuccessMessage(undefined);
                        
                        const response = await registerAction(values);
                        
                        if (response.status) {
                            setSuccessMessage("¡Cuenta creada con éxito! Redirigiendo al login...");
                            resetForm();
                            setTimeout(() => navigate('/auth/login'), 2500);
                        } else {
                            setApiError(response.message);
                        }
                        setSubmitting(false);
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="space-y-5">
                            <div>
                                <label htmlFor="nombre" className="block mb-2 text-sm font-medium text-slate-300">
                                    Nombre Completo
                                </label>
                                <Field 
                                    type="text" name="nombre" id="nombre" 
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors text-white placeholder-slate-500"
                                    placeholder="Juan Pérez"
                                />
                                <ErrorMessage name="nombre" component="div" className="mt-1 text-sm text-red-400" />
                            </div>

                            <div>
                                <label htmlFor="correo" className="block mb-2 text-sm font-medium text-slate-300">
                                    Correo Electrónico
                                </label>
                                <Field 
                                    type="email" name="correo" id="correo" 
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors text-white placeholder-slate-500"
                                    placeholder="ejemplo@hotel.com"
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
                                {isSubmitting ? 'Procesando...' : 'Registrarse'}
                            </button>
                        </Form>
                    )}
                </Formik>

                <p className="text-sm text-center text-slate-400 mt-4">
                    ¿Ya tienes una cuenta?{' '}
                    <Link to="/auth/login" className="font-semibold text-amber-500 hover:text-amber-400 hover:underline transition-colors">
                        Inicia sesión
                    </Link>
                </p>
            </div>
        </div>
    );
};