
import React from 'react';

const LoginModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white w-[320px] rounded-xl shadow-2xl p-6 transform transition-all scale-100 animate-scaleIn">
                <div className="text-center">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🔒</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-900 mb-2">Login Required</h3>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                        This feature requires you to be logged in.<br />
                        Please login to access all contents.
                    </p>

                    <div className="flex flex-col gap-2">
                        <button
                            onClick={onClose}
                            className="w-full bg-[#22B1ED] hover:bg-[#1a9acb] text-white font-bold py-3 rounded-lg transition-colors"
                        >
                            Go to Login
                        </button>
                        <button
                            onClick={onClose}
                            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-lg transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
