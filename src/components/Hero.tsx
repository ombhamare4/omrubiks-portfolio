import React from 'react';

const Hero: React.FC = () => {
    return (
        <article className="border-b border-separator pb-8 mb-8">
            <div className="flex flex-col gap-4 mb-6">
                <h2 className="font-heading text-4xl sm:text-5xl font-black leading-tight">
                    ENGINEER BUILDS SCALABLE SYSTEMS, FOCUSES ON CLEAN CODE
                </h2>

                <div className="flex items-center gap-4 text-sm font-mono text-ink-light border-y border-separator py-2 my-2">
                    <span className="font-bold">By Om Bhamare</span>
                    <span>•</span>
                    <span className="uppercase">Silicon Valley Bureau</span>
                    <span>•</span>
                    <span>4 Min Read</span>
                </div>
            </div>

            <div className="prose prose-lg max-w-none font-body text-ink">
                <p className="first-letter:text-7xl first-letter:font-heading first-letter:font-bold first-letter:text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
                    In a digital landscape often cluttered with unnecessary complexity, software engineer Om Bhamare has emerged with a singular focus: building reliable, maintainable systems that stand the test of time.
                </p>
                <p className="mt-4">
                    With a strong foundation in full-stack development and a keen eye for architectural detail, Bhamare brings a disciplined approach to every project. "Code is communication," says Bhamare. "It's not just about making it work; it's about making it understandable and resilient."
                </p>
                <p className="mt-4">
                    This portfolio serves not merely as a showcase of past work, but as a testament to a philosophy of engineering that prioritizes clarity, efficiency, and robustness.
                </p>
            </div>
        </article>
    );
};

export default Hero;
