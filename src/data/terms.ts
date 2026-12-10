export const termsOfService = {
  effectiveDate: 'December 9, 2026',

  sections: [
    {
      heading: 'Eligibility & Accounts',
      content: [
        'You must be at least 13 years old (or the minimum legal age in your jurisdiction) to access or use Civitas.',
        'You are responsible for providing accurate registration details, keeping your password confidential, and all activity that occurs under your account. Please notify us immediately at researchcivitas@gmail.com if you suspect unauthorized access.',
      ],
    },
    {
      heading: 'User-Generated Content',
      content: [
        'You retain ownership of the posts, uploads, messages, and other content you create and submit to Civitas ("User Content"), and you represent that you have the necessary rights to share it without infringing on any third party’s intellectual property, privacy, or legal rights.',
        'By submitting User Content, you grant Civitas a worldwide, non-exclusive, royalty-free, transferable license to host, store, display, reproduce, distribute, and format your User Content as needed to operate, display, and promote the Service until you delete your content or account (except where shared or cached by others).',
      ],
    },
    {
      heading: 'Prohibited Conduct',
      content: [
        'When using Civitas, you agree not to post unlawful, defamatory, harassing, hateful, sexually explicit, violent, or spam content, upload malware or malicious code, send phishing links or unauthorized advertisements, impersonate others, use unauthorized bots, or attempt to disrupt, scrape, or reverse-engineer the Service.',
        'We reserve the right (but have no obligation) to review, remove, or restrict any User Content and to suspend or terminate accounts that violate these Terms at our sole discretion.',
      ],
    },
    {
      heading: 'Intellectual Property',
      content: [
        'All original articles, branding, logos, site design, and software provided by Civitas (excluding User Content) are the property of Civitas and protected by applicable intellectual property laws. You may not copy, reproduce, or distribute our proprietary materials without prior written permission.',
      ],
    },
    {
      heading: 'Third-Party Links & Services',
      content: [
        'Civitas may contain links to third-party websites or rely on third-party tools such as analytics providers. We do not control or endorse third-party sites and are not responsible for their content, practices, or policies.',
      ],
    },
    {
      heading: 'Disclaimer of Warranties',
      content: [
        'The Service is provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not guarantee that Civitas will be uninterrupted, error-free, or completely secure.',
      ],
    },
    {
      heading: 'Limitation of Liability & Indemnification',
      content: [
        'To the maximum extent permitted by law, Civitas and its operators are not liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, profits, or goodwill arising out of or related to your use of the Service.',
        'You agree to defend, indemnify, and hold harmless Civitas and its operators from any claims, liabilities, damages, and expenses (including reasonable attorneys’ fees) arising from your use of the Service, your User Content, or your violation of these Terms.',
      ],
    },
    {
      heading: 'Governing Law & Dispute Resolution',
      content: [
        'These Terms are governed by and construed in accordance with the laws of the State of California, without regard to conflict-of-law principles. Any disputes arising under these Terms will be resolved exclusively in the state or federal courts located in San Diego County, California.',
      ],
    },
    {
      heading: 'Changes to These Terms',
      content: [
        'We reserve the right to modify these Terms at any time and will post the updated Terms on this page with a new effective date. Your continued use of Civitas after changes are posted constitutes acceptance of the revised Terms.',
      ],
    },
    {
      heading: 'Contact Us',
      content: [
        'If you have questions or concerns about these Terms of Service, please contact us at researchcivitas@gmail.com or reach out from San Diego, California, USA.',
      ],
    },
  ],
} as const;

export type TermsOfService = typeof termsOfService;