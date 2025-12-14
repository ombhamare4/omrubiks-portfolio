import React from 'react';

const Experience: React.FC = () => {
    const experiences = [
        {
            company: 'TechCorp Solutions',
            role: 'Software Engineer I',
            period: 'Jan 2024 – Present',
            description: 'Developing scalable microservices and optimizing legacy systems.',
            achievements: [
                'Reduced API latency by 40% through redis caching implementation.',
                'Collaborated with cross-functional teams to launch key user features.',
                'Maintained 99.9% uptime for core services during peak traffic.'
            ]
        },
        {
            company: 'Innovate Labs',
            role: 'Junior Developer Intern',
            period: 'May 2023 – Dec 2023',
            description: 'Assisted in frontend migration to React and implemented CI/CD pipelines.',
            achievements: [
                'Migrated 15+ legacy pages to modern React components.',
                'Improved build times by 25% by optimizing webpack configuration.',
                'Wrote comprehensive unit tests achieving 85% code coverage.'
            ]
        }
    ];

    return (
        <section className="mb-12">
            <div className="border-t-4 border-black border-double pt-1 mb-6">
                <h3 className="font-heading text-xl font-bold uppercase text-center bg-black text-white py-1 inline-block w-full">
                    Business & Technology
                </h3>
            </div>

            <div className="space-y-8">
                {experiences.map((exp, index) => (
                    <article key={index} className="border-b border-separator pb-6 last:border-0 last:pb-0">
                        <h4 className="font-heading text-2xl font-bold mb-1">{exp.company}</h4>
                        <div className="flex flex-wrap items-center gap-x-4 text-sm font-mono text-ink-light mb-3">
                            <span className="font-bold uppercase">{exp.role}</span>
                            <span className="text-gray-400">|</span>
                            <span className="italic">{exp.period}</span>
                        </div>

                        <p className="font-body text-sm mb-3 font-bold">{exp.description}</p>

                        <ul className="list-disc list-outside pl-4 space-y-1 font-body text-sm text-ink/90 marker:text-black">
                            {exp.achievements.map((item, i) => (
                                <li key={i} className="pl-1">{item}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Experience;
