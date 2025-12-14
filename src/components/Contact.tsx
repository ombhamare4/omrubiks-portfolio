import React from 'react';

const Contact: React.FC = () => {
    return (
        <section className="border-2 border-black p-4 bg-paper relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-paper px-2">
                <h3 className="font-heading text-xl font-bold uppercase tracking-tight">Classifieds</h3>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 font-mono text-xs">

                <div className="border border-black p-2 hover:bg-black hover:text-white transition-colors cursor-pointer group">
                    <strong className="block uppercase mb-1">Email For Inquiries</strong>
                    <span className="block mb-2 text-[10px] text-ink-light group-hover:text-gray-300">DIRECT LINE</span>
                    <a href="mailto:om.bhamare@example.com" className="block text-sm underline decoration-dotted">om.bhamare@example.com</a>
                </div>

                <div className="border border-black p-2 hover:bg-black hover:text-white transition-colors cursor-pointer group">
                    <strong className="block uppercase mb-1">GitHub Repositories</strong>
                    <span className="block mb-2 text-[10px] text-ink-light group-hover:text-gray-300">OPEN SOURCE WORK</span>
                    <a href="https://github.com/om-bhamare" target="_blank" rel="noopener noreferrer" className="block text-sm underline decoration-dotted">github.com/om-bhamare</a>
                </div>

                <div className="border border-black p-2 hover:bg-black hover:text-white transition-colors cursor-pointer group">
                    <strong className="block uppercase mb-1">LinkedIn Profile</strong>
                    <span className="block mb-2 text-[10px] text-ink-light group-hover:text-gray-300">PROFESSIONAL NETWORK</span>
                    <a href="https://linkedin.com/in/om-bhamare" target="_blank" rel="noopener noreferrer" className="block text-sm underline decoration-dotted">linkedin.com/in/om-bhamare</a>
                </div>

                <div className="text-center mt-2 border-t border-dotted border-black pt-2">
                    <p className="font-bold uppercase mb-1">Open To Work</p>
                    <p className="italic text-[10px]">
                        Available for full-time roles in software engineering. Serious inquiries only.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default Contact;
