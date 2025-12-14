import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screenw-full flex justify-center py-8 px-4 sm:px-6 lg:px-8 relative">
            <div className="w-full max-w-5xl bg-paper shadow-2xl overflow-hidden relative border border-separator/50">
                {/* Subtle inner shadow for depth */}
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.05)] z-10" />

                <main className="relative z-0 p-8 sm:p-12">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
