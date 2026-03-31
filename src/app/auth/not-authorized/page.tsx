'use client';

import Link from "next/link";
import { FaTimes, FaArrowLeft } from "react-icons/fa";

export default function NotAuthorizedPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#7b9ef0]">
            <div className="bg-[#c2d6ff] p-6 rounded-2xl shadow-xl max-w-lg w-full text-center border border-white/30">
                <div className="w-full h-[400px] bg-gray-800 rounded-xl mb-6 overflow-hidden relative shadow-inner">
                    <img 
                        src="https://i.pinimg.com/736x/38/83/b5/3883b5916a997f7fa88a9e49bab36c79.jpg" 
                        alt="Not Authorized" 
                        className="object-cover w-full h-full opacity-90" 
                    />
                </div>
                
                <div className="flex items-center justify-center space-x-2 text-xl font-bold text-gray-900 mb-1">
                    <FaTimes className="text-red-500 text-2xl" />
                    <span>Anda belum login</span>
                </div>
                <p className="text-sm text-gray-700 mb-8 font-medium">Silakan login terlebih dahulu</p>
                
                <Link href="/auth/login">
                    <button className="bg-[#2563eb] hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center mx-auto space-x-2 shadow-md w-1/2">
                        <FaArrowLeft className="text-sm" />
                        <span>Kembali</span>
                    </button>
                </Link>

            </div>
        </div>
    );
}