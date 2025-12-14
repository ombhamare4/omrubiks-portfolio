import React from 'react';
import SectionChapter from './SectionChapter';

const Contact: React.FC = () => {
    return (
        <SectionChapter number="END" title="Contact" watermark="">
            <div className="flex flex-col items-center text-center gap-12 max-w-2xl mx-auto">
                <p className="text-2xl font-serif italic text-gray-600">
                    "The next chapter begins here."
                </p>

                <div className="w-full bg-manga-white border-2 border-manga-black p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(10,10,10,1)]">
                    <h3 className="font-heading text-4xl mb-8 uppercase font-bold">Get In Touch</h3>

                    <form className="flex flex-col gap-6 text-left" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col">
                            <label className="font-mono text-xs uppercase mb-2 text-gray-500">Subject</label>
                            <input type="text" className="border-b-2 border-gray-300 focus:border-manga-red outline-none py-2 bg-transparent transition-colors font-sans" placeholder="Project Inquiry / Hello" />
                        </div>
                        <div className="flex flex-col">
                            <label className="font-mono text-xs uppercase mb-2 text-gray-500">Message</label>
                            <textarea className="border-b-2 border-gray-300 focus:border-manga-red outline-none py-2 bg-transparent transition-colors min-h-[100px] font-sans resize-none" placeholder="Write your message..."></textarea>
                        </div>

                        <button className="mt-4 bg-manga-black text-white font-heading font-bold uppercase py-4 hover:bg-manga-red transition-colors">
                            Send Transmission
                        </button>
                    </form>

                    <div className="flex justify-center gap-8 mt-12">
                        <a href="#" className="font-mono text-sm underline hover:text-manga-red">LinkedIn</a>
                        <a href="#" className="font-mono text-sm underline hover:text-manga-red">GitHub</a>
                        <a href="#" className="font-mono text-sm underline hover:text-manga-red">Email</a>
                    </div>
                </div>

                <footer className="mt-16 text-xs font-mono text-gray-400">
                    © {new Date().getFullYear()} Om Bhamare. Crafted with React & Tailwind.
                </footer>
            </div>
        </SectionChapter>
    );
};

export default Contact;
