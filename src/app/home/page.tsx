'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaSignOutAlt, FaTrophy, FaPlay, FaRedo } from 'react-icons/fa';
import { toast } from 'react-toastify';

export default function HomePage() {
    const router = useRouter();
    const [score, scoresaya] = useState(0);
    const [timeLeft, waktusaya] = useState(30); 
    const [isPlaying, bermain] = useState(false);
    const [bugPosition, posisi] = useState({ top: '40%', left: '45%' });
    const [highScore, skortinggi] = useState(0);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isPlaying && timeLeft > 0) {
            timer = setInterval(() => {
                waktusaya((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [isPlaying, timeLeft]);

    useEffect(() => {
        if (timeLeft === 0 && isPlaying) {
            bermain(false);
            toast.info(`Waktu habis! Skor kamu: ${score}`, { position: 'top-center' });
            if (score > highScore) {
                skortinggi(score);
                toast.success('Rekor Baru Terpecahkan!', { position: 'top-center' });
            }
        }
    }, [timeLeft, isPlaying, score, highScore]);

    const mulaigame = () => {
        scoresaya(0);
        waktusaya(30); 
        bermain(true); 
        moveBug();
    };

    const moveBug = () => {
        const newTop = Math.floor(Math.random() * 75) + 10;
        const newLeft = Math.floor(Math.random() * 75) + 10;
        posisi({ top: `${newTop}%`, left: `${newLeft}%` });
    };

    const catchBug = () => {
        if (!isPlaying) return;
        scoresaya((prev) => prev + 1); 
        moveBug(); 
    };

    const handleLogout = () => {
        document.cookie = "isLoggedIn=; path=/; max-age=0"; 
        localStorage.removeItem("isLoggedIn");
        toast.success("Berhasil Logout", { position: "top-right" });
        router.push("/auth/login");
    };

    return (
        <div className="min-h-screen bg-[#1a202c] flex flex-col items-center py-10 px-4">
            <div className="w-full max-w-2xl flex justify-between items-center mb-8 bg-gray-800 p-4 rounded-2xl shadow-lg border border-gray-700">
                <div>
                    <h1 className="text-2xl font-bold text-white">Dashboard Game</h1>
                    <p className="text-gray-400 text-sm">Selamat datang!</p>
                </div>
                <button 
                    onClick={handleLogout}
                    className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                    <FaSignOutAlt />
                    <span>Logout</span>
                </button>
            </div>

            <div className="w-full max-w-2xl bg-gray-800 rounded-3xl p-6 shadow-2xl border border-gray-700">
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-extrabold text-green-400 mb-2">TANGKAP SERANGGA! 🐛</h2>
                    <p className="text-gray-400">Pencet serangganya sebanyak mungkin sebelum waktu habis!</p>
                </div>

                <div className="flex justify-between items-center bg-gray-900 p-4 rounded-xl mb-6 border border-gray-700">
                    <div className="text-center w-24">
                        <p className="text-gray-400 text-sm font-semibold uppercase">Waktu</p>
                        <p className={`text-3xl font-bold ${timeLeft <= 5 && timeLeft > 0 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                            {timeLeft}s
                        </p>
                    </div>
                    <div className="text-center">
                        <p className="text-gray-400 text-sm font-semibold uppercase flex items-center justify-center gap-1">
                            <FaTrophy className="text-yellow-500" /> High Score
                        </p>
                        <p className="text-2xl font-bold text-yellow-500">{highScore}</p>
                    </div>
                    <div className="text-center w-24">
                        <p className="text-gray-400 text-sm font-semibold uppercase">Skor</p>
                        <p className="text-3xl font-bold text-green-400">{score}</p>
                    </div>
                </div>

                <div className="relative w-full h-80 bg-gray-900 rounded-2xl border-2 border-dashed border-gray-600 overflow-hidden">
                    {!isPlaying ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/80 backdrop-blur-sm z-10">
                            <button 
                                onClick={mulaigame}
                                className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all flex items-center gap-3"
                            >
                                {timeLeft === 0 ? <><FaRedo /> Main Lagi</> : <><FaPlay /> Mulai Game</>}
                            </button>
                        </div>
                    ) : null}

                    <button
                        onClick={catchBug}
                        disabled={!isPlaying}
                        className={`absolute text-5xl transform hover:scale-110 active:scale-95 transition-transform duration-100 ${!isPlaying && 'hidden'}`}
                        style={{ top: bugPosition.top, left: bugPosition.left }}
                    >
                        🐛
                    </button>
                </div>
            </div>
            
            <p className="text-gray-500 text-sm mt-8">Laurensius Pratama</p>
        </div>
    );
}