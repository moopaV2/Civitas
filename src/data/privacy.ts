export const privacyPolicy = {
  effectiveDate: 'December 9, 2026',

  sections: [
    {
      heading: 'Information We Collect',
      content: [
        'We collect information that you provide directly to us as well as data collected automatically when you use Civitas.',
        'When you register for an account, we collect your username, email address, and encrypted password. We also collect and store any posts, comments, messages, uploads, or other materials you submit to public or interactive areas of the Service.',
        'We may also automatically collect technical information when you visit our website—including your IP address, browser type, device type, operating system, referring URLs, pages viewed, and timestamps—through cookies, web beacons, and analytics tools such as Google Analytics to help us operate and improve the site.',
      ],
    },
    {
      heading: 'How We Use Your Information',
      content: [
        'We use the information we collect to create, maintain, and secure your Civitas account, publish and display your user-generated content, facilitate community interactions, and send administrative communications such as account confirmations, password resets, or policy updates.',
        'We also use this information to analyze website traffic, diagnose technical issues, improve site performance and content, and detect, prevent, or address fraud, spam, abuse, or security threats.',
      ],
    },
    {
      heading: 'Information Sharing',
      content: [
        'We do not sell your personal information. Your username and any public posts, comments, or uploads you submit are visible to other visitors and users of Civitas.',
        'We may share information with trusted third-party service providers who assist in operating our website (such as hosting providers and analytics services like Google Analytics), provided they are bound by confidentiality and data-protection obligations, or when required by law, court order, or governmental request.',
      ],
    },
    {
      heading: 'Cookies & Tracking',
      content: [
        'Civitas uses cookies and similar tracking technologies to keep you logged in, remember preferences, analyze site traffic, and understand visitor activity. You can control or disable cookies through your browser settings, though some features (such as staying signed in) may not function properly without them, and you can also use the Google Analytics Opt-out Browser Add-on.',
      ],
    },
    {
      heading: 'Data Retention & Security',
      content: [
        'We retain your account information and content for as long as your account remains active or as needed to provide the Service, and we implement reasonable administrative, technical, and physical safeguards—including password hashing and HTTPS encryption—to protect your information. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.',
      ],
    },
    {
      heading: 'Your Rights & Children’s Privacy',
      content: [
        'Depending on your location—including if you are a California resident under the CCPA/CPRA—you may have the right to request access to, correction of, or deletion of your personal information. To exercise these rights, contact us at researchcivitas@gmail.com.',
        'Civitas is not intended for children under 13 (or under 16 in certain jurisdictions), and we do not knowingly collect personal information from children under 13. If you believe a child has provided personal data, please contact us at researchcivitas@gmail.com so we can delete it.',
      ],
    },
    {
      heading: 'Changes to This Policy',
      content: [
        'We may update this Privacy Policy from time to time. When we do, we will revise the effective date and post the updated policy on this page. Your continued use of Civitas after changes take effect constitutes acceptance of the revised policy.',
      ],
    },
    {
      heading: 'Contact Us',
      content: [
        'If you have questions or concerns about this Privacy Policy, please contact us at researchcivitas@gmail.com or reach out from San Diego, California, USA.',
      ],
    },
  ],
} as const;

export type PrivacyPolicy = typeof privacyPolicy;