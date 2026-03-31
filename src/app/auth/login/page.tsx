'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthFormWrapper from "../../../components/AuthFormWrapper";
import SocialAuth from "../../../components/SocialAuth";
import Link from "next/link";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash, FaSync } from "react-icons/fa";

export default function LoginPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        captchaInput: "",
        rememberMe: false,
    });
    const [errors, eroruser] = useState<any>({});
    const [attempts, mencoba] = useState(3);
    const [showPassword, showpw] = useState(false);
    const [captchaText, setcaptcha] = useState("");

    const fungsicaptca = () => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let result = "";
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setcaptcha(result);
    };

    useEffect(() => {
        fungsicaptca();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
        eroruser((prev: any) => ({ ...prev, [name]: "" }));
    };

    const validasi = () => {
        let newErrors: any = {};
        let isValid = true;

        if (!formData.email.trim()) {
            newErrors.email = "Email tidak boleh kosong";
            isValid = false;
        } else if (!formData.email.match(/^\d+@gmail\.com$/)) {
            newErrors.email = "Email harus sesuai format (cth. 2907@gmail.com)";
            isValid = false;
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password tidak boleh kosong";
            isValid = false;
        } else if (!formData.password.match(/^\d+$/)) {
            newErrors.password = "Password harus berupa angka NPM 241712907";
            isValid = false;
        }

        if (!formData.captchaInput.trim()) {
            newErrors.captchaInput = "Captcha belum diisi";
            isValid = false;
        } else if (formData.captchaInput !== captchaText) {
            newErrors.captchaInput = "Captcha salah";
            isValid = false;
        }

        return { isValid, newErrors };
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (attempts <= 0) return;

        const { isValid, newErrors } = validasi();

        if (!isValid) {
            eroruser(newErrors);
            const newAttempts = attempts - 1;
            mencoba(newAttempts);

            if (newAttempts > 0) {
                toast.error(`Login Gagal! Sisa kesempatan: ${newAttempts}`, { position: "top-right" });
            } else {
                toast.error("Login gagal! Kesempatan login habis.", { position: "top-right" });
            }
            return;
        }

        toast.success("Login Berhasil!", { position: "top-right" });
        localStorage.setItem("isLoggedIn", "true"); 
        
        document.cookie = "isLoggedIn=true; path=/; max-age=86400";
        
        router.push("/home");
    };

    const handleSocialClick = (provider: string) => {
        if (attempts <= 0) return;

        const { isValid, newErrors } = validasi();

        toast.success(`${provider} Login Berhasil!`, { position: "top-right" });

        if (!isValid) {
            eroruser(newErrors);
            const newAttempts = attempts - 1;
            mencoba(newAttempts);

            if (newAttempts > 0) {
                toast.error(`Login Gagal! Sisa kesempatan: ${newAttempts}`, { position: "top-right" });
            } else {
                toast.error("Login gagal! Kesempatan login habis.", { position: "top-right" });
            }
            return;
        }

        localStorage.setItem("isLoggedIn", "true"); 

        document.cookie = "isLoggedIn=true; path=/; max-age=86400";
        
        router.push("/home");
    };

    const resetkesempatan = () => {
        if (attempts === 0) {
            mencoba(3);
            setFormData({ ...formData, captchaInput: "", password: "" });
            fungsicaptca();
            toast.success("Kesempatan login berhasil direset!", { position: "top-right" });
        }
    };

    return (
        <AuthFormWrapper title="Login">
            <p className="text-center font-bold text-gray-800 mb-6">Sisa Kesempatan: {attempts}</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="space-y-1">
                    <label htmlFor="email" className="text-sm text-gray-700">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="text"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.email ? "border-red-500" : "border-gray-300"} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                        placeholder="Masukan email"
                    />
                    {errors.email && <p className="text-red-600 text-sm italic mt-1">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                    <label htmlFor="password" className="text-sm text-gray-700">Password</label>
                    <div className="relative">
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 rounded-lg border ${errors.password ? "border-red-500" : "border-gray-300"} focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10`}
                            placeholder="Masukan password"
                        />
                        <button
                            type="button"
                            onClick={() => showpw(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                        >
                            {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                        </button>
                    </div>
                    {errors.password && <p className="text-red-600 text-sm italic mt-1">{errors.password}</p>}
                </div>

                <div className="flex items-center justify-between mt-2 mb-2">
                    <label className="flex items-center text-sm text-gray-700 cursor-pointer">
                        <input
                            type="checkbox"
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                            className="mr-2 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                        />
                        Ingat Saya
                    </label>
                    <Link href="/auth/forgot-password" className="text-sm font-bold text-blue-600 hover:text-blue-800">
                        Forgot Password?
                    </Link>
                </div>

                <div className="space-y-1 mt-2">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm text-gray-700">Captcha:</span>
                        <span className="font-bold text-lg text-gray-900 bg-gray-100 px-3 py-1 rounded">
                            {captchaText}
                        </span>
                        <button type="button" onClick={fungsicaptca} className="text-blue-600 font-bold hover:text-blue-800 cursor-pointer transition-colors">
                            <FaSync />
                        </button>
                    </div>
                    <input
                        type="text"
                        name="captchaInput"
                        value={formData.captchaInput}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.captchaInput ? "border-red-500" : "border-gray-300"} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                        placeholder="Masukan captcha"
                    />
                    {errors.captchaInput && <p className="text-red-600 text-sm italic mt-1">{errors.captchaInput}</p>}
                </div>

                <div className="flex flex-col space-y-3 pt-4">
                    <button
                        type="submit"
                        disabled={attempts === 0}
                        className={`w-full font-bold py-3 px-4 rounded-lg text-white transition-all duration-300 ${attempts === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-800 transform hover:shadow-lg cursor-pointer"}`}
                    >
                        Sign In
                    </button>
                    <button
                        type="button"
                        onClick={resetkesempatan}
                        disabled={attempts > 0}
                        className={`w-full font-bold py-3 px-4 rounded-lg text-white transition-all duration-300 ${attempts > 0 ? "bg-slate-400 cursor-not-allowed opacity-80" : "bg-green-500 hover:bg-green-600 transform hover:shadow-lg cursor-pointer"}`}
                    >
                        Reset Kesempatan
                    </button>
                </div>
            </form>

            <div className="mt-8">
                <SocialAuth onClick={handleSocialClick} />
            </div>

            <p className="mt-6 text-center text-sm text-gray-700">
                Tidak punya akun?{" "}
                <Link href="/auth/register" className="text-blue-600 hover:text-blue-800 font-bold">
                    Daftar
                </Link>
            </p>
        </AuthFormWrapper>
    );
}