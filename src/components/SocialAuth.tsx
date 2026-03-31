'use client';
import { FaGoogle, FaGithub, FaFacebook } from 'react-icons/fa';

interface SocialAuthProps {
    onClick?: (provider: string) => void;
}

const SocialAuth = ({ onClick }: SocialAuthProps) => {
    return (
        <div className="space-y-4">
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Atau masuk dengan</span>
                </div>
            </div>
            <div className="flex space-x-4 justify-center">
                <button
                    type="button"
                    onClick={() => onClick && onClick('Google')}
                    className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                    <FaGoogle className="text-xl text-red-600" />
                </button>
                <button
                    type="button"
                    onClick={() => onClick && onClick('GitHub')}
                    className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                    <FaGithub className="text-xl text-gray-800" />
                </button>
                <button
                    type="button"
                    onClick={() => onClick && onClick('Facebook')}
                    className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                    <FaFacebook className="text-xl text-blue-600" />
                </button>
            </div>
        </div>
    );
};

export default SocialAuth;