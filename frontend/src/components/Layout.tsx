import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-[#1a1a1a] flex items-center justify-center p-0 md:p-8">
            {/* Book Container */}
            <main className="w-full max-w-7xl bg-manga-white min-h-[calc(100vh-2rem)] md:min-h-[90vh] shadow-2xl relative overflow-hidden flex flex-col items-center">
                {/* Decorative Spine/Border for Spread effect on Desktop */}
                <div className="hidden md:block absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-r from-gray-300 to-transparent z-20"></div>
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-gray-200 z-10 -translate-x-1/2"></div>

                {children}

                {/* Footer/Page Number Area - Global */}
                <div className="fixed bottom-4 right-8 font-mono text-xs opacity-50 hidden md:block mix-blend-multiply">
                    <span className="bg-manga-black text-manga-white px-2 py-1">OM BHAMARE</span>
                </div>
            </main>
        </div>
    );
};

export default Layout;
