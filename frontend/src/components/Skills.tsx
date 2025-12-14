import React from 'react';

const Skills: React.FC = () => {
    return (
        <section className="bg-accent-gray/20 border-y border-black p-6 mb-8">
            <h3 className="font-heading text-lg font-bold uppercase mb-4 border-b border-black pb-2">
                Tech Brief
            </h3>

            <div className="space-y-6">
                <div>
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wider mb-2">Backend Infrastructure</h4>
                    <p className="font-mono text-xs leading-relaxed text-ink-light">
                        Node.js, Express, Python, Django, PostgreSQL, MongoDB, Redis, Docker, Kubernetes, AWS (EC2, S3, Lambda)
                    </p>
                </div>

                <div className="border-t border-dashed border-gray-400 pt-4">
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wider mb-2">Frontend Development</h4>
                    <p className="font-mono text-xs leading-relaxed text-ink-light">
                        React, TypeScript, Next.js, Tailwind CSS, HTML5, CSS3, Webpack, Vite, Redux, Jest
                    </p>
                </div>

                <div className="border-t border-dashed border-gray-400 pt-4">
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wider mb-2">Developer Tools</h4>
                    <p className="font-mono text-xs leading-relaxed text-ink-light">
                        Git, GitHub Actions, Linux, Postman, Figma, VS Code, CI/CD Pipelines
                    </p>
                </div>
            </div>

            <div className="mt-4 pt-2 border-t border-black text-center">
                <span className="font-mono text-xs uppercase cursor-pointer hover:underline text-ink-light">
                    [ See Full Technical Specification ]
                </span>
            </div>
        </section>
    );
};

export default Skills;
