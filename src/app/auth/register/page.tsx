'use client';

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthFormWrapper from "../../../components/AuthFormWrapper";
import SocialAuth from "../../../components/SocialAuth";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash, FaSync } from "react-icons/fa";

export default function RegisterPage() {
    const router = useRouter();
    const { register, handleSubmit, watch, setValue, clearErrors, formState: { errors } } = useForm({
        mode: "onChange" 
    });

    const [captchaText, setcaptchasaya] = useState("");
    const [showPassword, liatpw] = useState(false);
    const [showConfirmPassword, konfirpw] = useState(false);
    
    const [passwordStrength, pwstrength] = useState(0);
    const [confirmPasswordStrength, konfirpwstrength] = useState(0);

    const passwordValue = watch("password", "");
    const confirmPasswordValue = watch("confirmPassword", "");

    const generateCaptcha = () => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        let result = "";
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setcaptchasaya(result);
        setValue('captchaInput', '');
        clearErrors('captchaInput');
    };

    useEffect(() => {
        generateCaptcha();
    }, []);

    const calculateStrength = (pwd: string) => {
        if (!pwd) return 0;
        return (
            (pwd.length > 7 ? 25 : 0) +
            (/[A-Z]/.test(pwd) ? 25 : 0) +
            (/[0-9]/.test(pwd) ? 25 : 0) +
            (/[^A-Za-z0-9]/.test(pwd) ? 25 : 0)
        );
    };

    useEffect(() => {
        pwstrength(calculateStrength(passwordValue));
        konfirpwstrength(calculateStrength(confirmPasswordValue));
    }, [passwordValue, confirmPasswordValue]);

    const handleSocialClick = (provider: string) => {
        toast.success(`${provider} Login Berhasil!`, {position: "top-right"})
    }
    const onSubmit = (data: any) => {
        toast.success("Register Berhasil!", { position: "top-right" });
        router.push("/auth/login");
    };

    return (
        <AuthFormWrapper title="Register">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">

                <div className="space-y-1">
                    <label className="text-sm text-gray-700">
                        Username <span className="text-gray-500 text-xs">(max 8 karakter)</span>
                    </label>
                    <input
                        {...register('username', { 
                            required: "Username wajib diisi",
                            minLength: { value: 3, message: "Username minimal 3 karakter" },
                            maxLength: { value: 8, message: "Username maksimal 8 karakter" }
                        })}
                        className={`w-full px-4 py-2.5 rounded-md border ${errors.username ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"} focus:outline-none focus:ring-2`}
                        placeholder="Masukkan username"
                    />
                    {errors.username && <p className="text-red-600 text-sm italic">{errors.username.message as string}</p>}
                </div>

                <div className="space-y-1">
                    <label className="text-sm text-gray-700">Email</label>
                    <input
                        type="email"
                        {...register('email', { 
                            required: "Email wajib diisi",
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|co)$/,
                                message: "Format email harus valid (mengandung @ dan .com/.net/.co)"
                            }
                        })}
                        className={`w-full px-4 py-2.5 rounded-md border ${errors.email ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"} focus:outline-none focus:ring-2`}
                        placeholder="Masukkan email"
                    />
                    {errors.email && <p className="text-red-600 text-sm italic">{errors.email.message as string}</p>}
                </div>

                <div className="space-y-1">
                    <label className="text-sm text-gray-700">Nomor Telepon</label>
                    <input
                        type="tel"
                        {...register('nomortelp', { 
                            required: "Nomor telepon wajib diisi",
                            minLength: { value: 10, message: "Nomor telepon minimal 10 karakter" },
                            pattern: { value: /^[0-9]+$/, message: "Hanya boleh berisi angka" }
                        })}
                        onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '') }}
                        className={`w-full px-4 py-2.5 rounded-md border ${errors.nomortelp ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"} focus:outline-none focus:ring-2`}
                        placeholder="Masukkan nomor telepon"
                    />
                    {errors.nomortelp && <p className="text-red-600 text-sm italic">{errors.nomortelp.message as string}</p>}
                </div>

                <div className="space-y-1 pt-1">
                    <label className="text-sm text-gray-700">Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            {...register('password', { 
                                required: "Password wajib diisi",
                                minLength: { value: 8, message: "Password minimal 8 karakter" }
                            })}
                            className={`w-full px-4 py-2.5 rounded-md border ${errors.password ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"} focus:outline-none focus:ring-2 pr-10`}
                            placeholder="Masukkan password"
                        />
                        <button
                            type="button"
                            onClick={() => liatpw(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 cursor-pointer"
                        >
                            {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                        </button>
                    </div>
                    
                    {passwordValue && (
                        <div className="transition-all duration-300 ease-in-out">
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div 
                                    className={`h-2 rounded-full transition-all duration-300 ${passwordStrength <= 25 ? 'bg-red-500' : passwordStrength <= 50 ? 'bg-yellow-500' : passwordStrength <= 75 ? 'bg-blue-500' : 'bg-green-500'}`} 
                                    style={{ width: `${passwordStrength}%` }}
                                ></div>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">Strength: {passwordStrength}%</p>
                        </div>
                    )}
                    
                    {errors.password && <p className="text-red-600 text-sm italic">{errors.password.message as string}</p>}
                </div>

                <div className="space-y-1 pt-1">
                    <label className="text-sm text-gray-700">Konfirmasi Password</label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            {...register('confirmPassword', { 
                                required: "Konfirmasi password wajib diisi",
                                validate: (val) => val === passwordValue || "Konfirmasi password tidak cocok"
                            })}
                            className={`w-full px-4 py-2.5 rounded-md border ${errors.confirmPassword ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"} focus:outline-none focus:ring-2 pr-10`}
                            placeholder="Masukkan ulang password"
                        />
                        <button
                            type="button"
                            onClick={() => konfirpw(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 cursor-pointer"
                        >
                            {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                        </button>
                    </div>

                    {confirmPasswordValue && (
                        <div className="transition-all duration-300 ease-in-out">
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div 
                                    className={`h-2 rounded-full transition-all duration-300 ${confirmPasswordStrength <= 25 ? 'bg-red-500' : confirmPasswordStrength <= 50 ? 'bg-yellow-500' : confirmPasswordStrength <= 75 ? 'bg-blue-500' : 'bg-green-500'}`} 
                                    style={{ width: `${confirmPasswordStrength}%` }}
                                ></div>
                            </div>
                            <p className="text-sm text-gray-600 mt-1 mb-1">Strength: {confirmPasswordStrength}%</p>
                        </div>
                    )}
                    
                    {errors.confirmPassword && <p className="text-red-600 text-sm italic">{errors.confirmPassword.message as string}</p>}
                </div>

                <div className="space-y-1 pt-2">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm text-gray-700">Captcha:</span>
                        <span className="font-bold text-lg text-gray-900 bg-gray-100 px-3 py-1.5 rounded-md tracking-wider">
                            {captchaText}
                        </span>
                        <button type="button" onClick={generateCaptcha} className="text-blue-600 font-bold hover:text-blue-800 cursor-pointer transition-colors">
                            <FaSync size={18} />
                        </button>
                    </div>
                    <input
                        type="text"
                        {...register('captchaInput', { 
                            required: "Harus sesuai dengan captcha yang ditampilkan",
                            validate: (val) => val === captchaText || "Harus sesuai dengan captcha yang ditampilkan"
                        })}
                        className={`w-full px-4 py-2.5 rounded-md border ${errors.captchaInput ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"} focus:outline-none focus:ring-2`}
                        placeholder="Masukkan captcha"
                    />
                    {errors.captchaInput && <p className="text-red-600 text-sm italic mt-1">{errors.captchaInput.message as string}</p>}
                </div>

                <button 
                    type="submit" 
                    className="w-full bg-[#1d4ed8] hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 transform hover: scale-[1.02] hover:shadow-lg mt-6 cursor-pointer"
                >
                    Register
                </button>
            </form>

            <div className="mt-8">
                <SocialAuth onClick={handleSocialClick} />
            </div>

            <p className="mt-6 text-center text-sm text-gray-700">
                Sudah punya akun?{" "}
                <Link href="/auth/login" className="text-blue-600 hover:text-blue-800 font-bold">
                    Login
                </Link>
            </p>
        </AuthFormWrapper>
    );
}