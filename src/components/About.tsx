import React from 'react';

const About: React.FC = () => {
    return (
        <section className="mb-12">
            <h3 className="font-heading text-2xl font-bold uppercase border-b-2 border-black mb-4 pb-1 inline-block">
                About the Engineer
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-body text-sm leading-relaxed text-justify">
                <div>
                    <p className="mb-4">
                        <span className="font-bold uppercase tracking-wider">Background —</span> Om Bhamare is a Software Engineer I with a passion for turning complex problems into elegant solutions. His journey began with a curiosity about how things work, evolving into a dedicated career in software development.
                    </p>
                    <p>
                        He believes in the power of continuous learning. In an industry that changes overnight, adaptability is his greatest asset. From mastering new frameworks to diving deep into system design patterns, the pursuit of knowledge is constant.
                    </p>
                </div>

                <div>
                    <blockquote className="font-heading text-xl leading-tight border-l-4 border-black pl-4 my-4 italic text-ink-light">
                        "The best code is the code you don't have to write. Simplicity is the ultimate sophistication in software design."
                    </blockquote>
                    <p>
                        When not coding, Bhamare can be found exploring new technologies, contributing to open-source projects, or refining his understanding of distributed systems. He approaches every challenge with a 'student mindset'—always open to feedback, always ready to improve.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
