import React from 'react';

const Projects: React.FC = () => {
    const projects = [
        {
            title: 'E-Commerce Microservices',
            summary: 'Scalable backend architecture for high-volume retail',
            problem: 'The legacy monolithic application was suffering from frequent downtime during traffic spikes and slow deployment cycles.',
            solution: 'Re-architected the system into independently deployable microservices using Docker and Kubernetes. Implemented an event-driven architecture with RabbitMQ for asynchronous processing.',
            stack: ['Node.js', 'Kubernetes', 'RabbitMQ', 'PostgreSQL'],
            outcome: 'Resulted in 99.99% uptime during Black Friday sales and reduced deployment time from 2 hours to 15 minutes.'
        },
        {
            title: 'Real-Time Analytics Dashboard',
            summary: 'Data visualization tool for financial markets',
            problem: 'Traders needed sub-second updates on market data to make informed decisions, but the existing system had a 10-second delay.',
            solution: 'Built a WebSocket-based streaming service delivering real-time data updates. Optimized frontend rendering with React virtualization to handle thousands of data points.',
            stack: ['React', 'WebSockets', 'D3.js', 'Go'],
            outcome: 'Reduced data latency to under 100ms, increasing user engagement by 40%.'
        }
    ];

    return (
        <section className="mb-8">
            <div className="flex items-center gap-4 mb-6">
                <div className="h-px bg-black flex-grow" />
                <h3 className="font-heading text-2xl font-black uppercase tracking-tight">
                    Case Reports
                </h3>
                <div className="h-px bg-black flex-grow" />
            </div>

            <div className="space-y-12">
                {projects.map((project, index) => (
                    <article key={index} className="grid grid-cols-1 gap-6">
                        <div className="border-b border-black pb-4">
                            <h4 className="font-heading text-3xl font-bold mb-2 leading-none">{project.title}</h4>
                            <p className="font-mono text-sm text-ink-light italic">{project.summary}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-body text-sm leading-relaxed">
                            <div>
                                <strong className="block font-heading text-lg mb-2 uppercase tracking-wide">The Problem</strong>
                                <p className="mb-4 text-justify">{project.problem}</p>

                                <strong className="block font-heading text-lg mb-2 uppercase tracking-wide">The Solution</strong>
                                <p className="text-justify">{project.solution}</p>
                            </div>

                            <div>
                                <strong className="block font-heading text-lg mb-2 uppercase tracking-wide">Technical Stack</strong>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.stack.map((tech) => (
                                        <span key={tech} className="border border-black px-2 py-1 text-xs font-mono uppercase bg-gray-100">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="bg-gray-100 p-4 border-l-4 border-black">
                                    <strong className="block font-heading text-sm mb-1 uppercase tracking-wide">Impact Analysis</strong>
                                    <p className="italic">{project.outcome}</p>
                                </div>
                            </div>
                        </div>

                        {index !== projects.length - 1 && <div className="border-b-4 border-double border-separator mt-4" />}
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Projects;
