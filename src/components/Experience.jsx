import React from "react";

export default function Experience() {
    const experiences = [
        {
            company: "Nunsys",
            location: "Remote",
            role: "Software Developer",
            date: "April 2025 - November 2026",
            description: [
                "Engineered and documented a React/TypeScript time-tracking app on Power Apps and Dataverse with separate employee and admin roles, plus admin tools to edit time records and manage time records for 250 employees",
                "Implemented 8 REST API integrations for Dynamics 365 Business Central (AL), exposing staging tables as endpoints and posting shop-floor output, scrap, downtime, and consumption entries to the correct journals; processed 850+ records per shift with automated error logging for failed rows",
                'Owned CI/CD for Power Platform and AL solutions, managing source control and release pipelines in Azure DevOps across dev/test/prod environments'
            ]

        },
        {
            company: "DNR Studios",
            location: "New York, NY",
            role: "Software Engineer Intern",
            date: "July 2022 - August 2022",
            description: [
                'Programmed a web-based Solitaire game using JavaScript, HTML, and CSS, featuring click-to-draw card mechanics and background audio',
                'Created a responsive Bootstrap layout that condenses card piles to fit any screen; adopted as the onboarding reference for a 14-person intern cohort',
                'Redesigned 8 UX/UI screens for a podcast app in Figma, streamlining navigation across key user journeys and incorporating iterative feedback from the owner, co-owner, and development team'
            ]

        }
    ];

    return (
        <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-20">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-20">
                    <div className="md:w-1/3">
                        <h2 className="text-5xl md:text-8xl  font-medium sticky top-32 tracking-tighter uppercase leading-[0.85]">
                            Career <br /><span className="italic">History</span>
                        </h2>
                    </div>

                    <div className="md:w-2/3 space-y-24">
                        {experiences.map((exp) => (
                            <div key={exp.company} className="experience-row group relative border-b pb-20">
                                <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-4">
                                    <div>
                                        <h3 className="text-3xl font-semibold transition-all tracking-tighter">
                                            {exp.role}
                                        </h3>
                                        <p className="text-xs uppercase tracking-[0.2em] font-bold mt-2">
                                            {exp.company} <span className="opacity-50">/</span> {exp.location}
                                        </p>
                                    </div>
                                    <span className="text-xs font-mono uppercase tracking-widest">
                                        {exp.date}
                                    </span>
                                </div>

                                <ul className="space-y-4 max-w-2xl">
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="flex items-start space-x-4">
                                            <div className="w-1.5 h-1.5 rounded-full bg-current mt-2 opacity-30 shrink-0" />
                                            <p className="text-lg font-light leading-relaxed">
                                                {item}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}