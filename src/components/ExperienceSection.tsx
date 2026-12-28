import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import amazonLogo from 'app:asset/amazonLogo.png';
import oracleLogo from 'app:asset/oracleLogo.png';
import healthNowLogo from 'app:asset/healthNowLogo.png';
import storyOfMakersLogo from 'app:asset/storyOfMakersLogo.png';

const healthNowCertUrl = import.meta.env.VITE_HEALTHNOW_CERT_URL;
const storyOfMakersCertUrl = import.meta.env.VITE_STORY_OF_MAKERS_CERT_URL;

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      company: 'Amazon (GREF Tech)',
      logo: amazonLogo,
      location: 'Hyderabad, IN',
      roles: [
        {
          title: 'System Development Engineer 1',
          period: 'Nov 25 - Present',
          description: [
            'Co-designed the architecture for an automated SOX access-compliance platform evaluating 5 million+ employee-permission assignments against 118k+ segregation-of-duties rules; compared four designs and built Python workflows for ingestion, validation, conflict detection and exception resolution.',
            'Implemented an AWS Step Functions workflow that verifies cross-region replication per data object, replacing fixed wait periods. Added fail-closed error and timeout handling plus Amazon SNS completion notifications; deployed for production downstream processing.',
            'Built configurable CSV access-data ingestion that derives permission types from column headers, allowing new permissions to be onboarded without code changes.',
            'Improved SmartLockers event reliability with DynamoDB-backed deduplication, HTTP 409 conflict tracking, HTTP 429 retries with backoff and provisioned concurrency; validated concurrent events and achieved 98.91% unit-test coverage.',
            'Built AWS CDK infrastructure to migrate SmartLockers to a dedicated account, integrated an Athena-based employee-data source, and added production pipeline bake periods and rollback alarms.',
            'Strengthened production reliability and security across legacy finance services by fixing recurring API/dashboard failures, adding CI/CD rollback alarms and certificate-expiry monitoring across 15 Windows hosts, and enabling pgAudit and AWS KMS customer-managed encryption for Aurora audit logs.',
            'Contributed to decommissioning always-on OneStream development and production environments by coordinating database and file-system backups, retiring orphaned snapshots, and removing deprecated accounts from monitoring, automation and patching configurations.',
          ],
        },
      ],
    },
    {
      company: 'Oracle Financial Services Software',
      logo: oracleLogo,
      location: 'Bengaluru, IN',
      roles: [
        {
          title: 'Software Developer 2',
          period: 'Sep 24 - Nov 25',
          description: [
            'Redesigned the Role-Based Access Control (RBAC) architecture, moving authorization checks from individual microservices to the API gateway using URL and HTTP method-based policies; the redesign covered approximately 600 microservices and 8,000+ APIs.',
            'Designed a Kafka Streams-based access logging solution with buffering and fallback mechanisms to improve reliability and observability of authorization events.',
            'Improved Oracle Banking Accounts API performance, reducing account creation latency from 4 seconds to 500 milliseconds through caching, request-context optimization, JPA improvements and database indexing.',
            'Revamped audit capabilities to support both UTC and branch-local timestamps, including timezone-aware audit history.',
            'Owned feature development, production issue resolution, release management and maintenance of the Security Management Services platform.',
          ],
        },
        {
          title: 'Associate Application Developer',
          period: 'Jul 22 - Sep 24',
          description: [
            'Led the integration of SCIM specifications to automate migration of SSO-based users, supporting the migration of approximately 10,000 users.',
            'Contributed to the development and maintenance of Oracle Banking Security Management Services, implementing security and access-management enhancements.',
            'Resolved and implemented 250+ bug fixes and feature enhancements across multiple product versions, improving application stability and reliability.',
            'Collaborated with development and consulting teams to investigate and resolve high-severity production issues.',
            'Contributed to improvements in user access management, role administration and audit capabilities across enterprise banking applications.',
          ],
        },
      ],
    },
    {
      company: 'HealthNow Technologies',
      logo: healthNowLogo,
      location: 'Mumbai, IN',
      roles : [
        {
          title: 'Software Engineer Intern',
          period: 'May 21 - Jul 21',
          description: [
            'Used flutter framework for developing an e-commerce application for both Android and iOS platforms.',
            'Designed pixel-perfect User Interface and worked with a team using Model-View-ViewModel design pattern for the application.',
            'Implemented Login screen and OTP authentication using JSON Web Token.',
          ],
          certificateLink: healthNowCertUrl,
        },
      ],
    },
    {
      company: 'Story Of Makers',
      logo: storyOfMakersLogo,
      location: 'Mumbai, IN',
      roles : [
        {
          title: 'Coding Instructor',
          period: 'Oct 20 - Dec 20',
          description: [
            'Contributed to planning appropriate and engaging lessons learning applications.',
            'Taught diverse student population by employing various learning styles and abilities.',
            'Graded quizzes, tests, homework and projects to provide students with timely academic progress information and feedback.',
          ],
          certificateLink: storyOfMakersCertUrl,
        },
      ],
    },
  ];

  return (
    <section id="experience" className="min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-white mb-16"
        >
          Experience
        </motion.h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all hover:bg-white/10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                      <img src={exp.logo} alt="Company Logo" />
                    </div>
                    <div>
                      <h3 className="text-white">{exp.company}</h3>
                      <p className="text-gray-400">{exp.location}</p>
                    </div>
                  </div>
              </div>

              {exp.roles.map((role, ind) => (
                <div className='mb-6' key={ind}>
                  <div className="flex justify-between items-center mt-4 md:mt-0">
                    <p className="text-white italic">{role.title}</p>
                    <p className="text-gray-400">{role.period}</p>
                  </div>
                  
                  <ul className="space-y-2 text-gray-200">
                    {role.description.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-white mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {('certificateLink' in role) && (
                    <div className="mt-4">
                      <a
                        onClick={() => window.open(role.certificateLink, '_blank')}
                        className="inline-block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        Certificate Link
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
