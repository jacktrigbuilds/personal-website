import React from 'react';

export default function Certifications() {
  const certifications = [
    
    {
      id: 1,
      title: 'AWS Certified AI Practitioner',
      issuer: 'Amazon Web Services',
      date: 'March 2026',
      description: 'Demonstrated expertise in AI, ML and generative AI  concepts, methods, and strategies in general and on AWS.',
      embedId: 'e2b11215-f5ed-42c1-8346-978d7d2be719',
    }, 
    {
      id: 2,
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: 'March 2026',
      description: 'Certified understanding of AWS Cloud concepts, services, and best practices for cloud computing.',
      embedId: 'd9576ece-3057-419d-aebb-7f54f5783fc9', 
    },
    {
      id: 3,
      title: 'Professional Scrum Developer™ I (PSD I)',
      issuer: 'Scrum.org',
      date: 'March 2026',
      description: 'Demonstrated expertise in applying the Scrum framework to effectively manage and deliver projects in an Agile environment.',
      embedId: '26d253f3-c530-4b2f-aff0-84af587533ce', 
    },
    {
      id: 4,
      title: 'CompTIA Security+ Certification',
      issuer: 'CompTIA',
      date: 'February 2026',
      description: 'Demonstrated expertise in core cybersecurity principles, risk management, and best practices for securing networks and systems.',
      embedId: 'c14fa343-c73e-4292-b7a3-0b3ed598b87d', 

    },
    {
      id: 5,
      title: 'CompTIA Network+ Certification',
      issuer: 'CompTIA',
      date: 'October 2025',
      description: 'Demonstrated expertise in networking concepts, protocols, and best practices for designing, managing, and troubleshooting networks.',
      embedId: 'f1f180c0-eb58-4859-be33-b10ca133e928', 
    },
  ];

  // Load Credly embed script
  React.useEffect(() => {
    const script = document.createElement('script');
    script.src = '//cdn.credly.com/assets/utilities/embed.js';
    script.async = true;
    script.type = 'text/javascript';
    document.head.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      const existingScript = document.querySelector('script[src="//cdn.credly.com/assets/utilities/embed.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold text-white mb-6">
        Certifications
      </h1>

      <p className="text-gray-300 mb-8">
        Here are some of the certifications I've earned to validate my skills and knowledge in various technologies.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="p-8"
          >
              <div className="flex flex-col items-center space-y-4">
                {/* Credly Badge Embed */}
                <div className="flex-shrink-0">
                  <div
                    data-iframe-width="400"
                    data-iframe-height="270"
                    data-share-badge-id={cert.embedId}
                    data-share-badge-host="https://www.credly.com"
                  ></div>
                </div>

                <div className="flex-1 min-w-0 text-center">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-blue-400 font-medium mb-3">
                    {cert.issuer}
                  </p>
                  <p className="text-sm text-gray-400 mb-2">
                    Issued: {cert.date}
                  </p>
                  <p className="text-sm text-gray-300 mb-4">
                    {cert.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-center">
                <a
                  href={`https://www.credly.com/badges/${cert.embedId}/public_url`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors inline-flex items-center"
                >
                  View on Credly
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Certification Section */}
        <div className="mt-8 p-6">
          <h3 className="text-lg font-semibold text-blue-100 mb-2">
            Preparing for More Certifications
          </h3>
          <p className="text-blue-300">
            I'm currently studying for additional certifications. Check back soon for updates!
          </p>
        </div>
    </div>
  );
}