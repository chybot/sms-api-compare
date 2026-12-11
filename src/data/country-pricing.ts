export interface CountryProviderRate {
  slug: string;
  name: string;
  outboundSmsUsd: number;
  alphanumericSenderId: 'Supported (Dynamic)' | 'Pre-registration required' | 'Not supported';
  otpBestFor: string;
  notes: string;
}

export interface CountryPricingGuide {
  slug: string;
  country: string;
  code: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  senderIdSummary: string;
  complianceSummary: string;
  deliverabilitySummary: string;
  rates: CountryProviderRate[];
  faqs: { question: string; answer: string }[];
}

export const COUNTRY_PRICING_GUIDES: CountryPricingGuide[] = [
  {
    slug: 'germany',
    country: 'Germany',
    code: 'DE',
    title: 'Compare SMS API Pricing for Germany (2026): OTP, Rates & Sender ID',
    h1: 'SMS API Pricing & Providers for Germany (2026)',
    description: 'Compare SMS API pricing for German numbers across Twilio, Plivo, Vonage, Telnyx, Sinch & Infobip. Includes Alphanumeric Sender ID support, OTP deliverability & GDPR compliance.',
    intro: 'Sending SMS to German mobile networks (Telekom, Vodafone, O2) costs significantly more than US traffic because German carriers charge high termination fees. Choosing a provider with direct Tier-1 German routes protects both your unit economics and OTP login delivery speed.',
    senderIdSummary: 'Germany supports dynamic Alphanumeric Sender IDs (up to 11 characters, e.g., your brand name) without lengthy pre-registration on most direct-route providers, making it ideal for transactional alerts and OTP login messages.',
    complianceSummary: 'All A2P SMS sent to German recipients must comply with GDPR and the German Act Against Unfair Competition (UWG). Marketing SMS requires explicit double opt-in and a clear opt-out mechanism; transactional OTPs are exempt from marketing opt-in rules.',
    deliverabilitySummary: 'For OTP login messages in Germany, direct carrier connections (Infobip, Sinch, Vonage, Twilio) deliver median latency under 4 seconds, whereas grey-route aggregators frequently suffer filtering or sender ID overwriting.',
    rates: [
      { slug: 'telnyx', name: 'Telnyx', outboundSmsUsd: 0.068, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Cost-sensitive European SaaS', notes: 'Competitive EU termination with transparent per-carrier billing.' },
      { slug: 'plivo', name: 'Plivo', outboundSmsUsd: 0.072, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'High-volume transactional & OTP', notes: 'Direct German carrier routes and simple REST API.' },
      { slug: 'sinch', name: 'Sinch', outboundSmsUsd: 0.075, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Enterprise EU deliverability', notes: 'Strong European Tier-1 operator relationships and GDPR EU data hosting.' },
      { slug: 'vonage', name: 'Vonage', outboundSmsUsd: 0.082, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Verify API & multi-channel OTP', notes: 'Mature Verify API with automatic fallback to voice/WhatsApp.' },
      { slug: 'infobip', name: 'Infobip', outboundSmsUsd: 0.085, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Enterprise banking & fintech OTP', notes: 'Direct connections to Deutsche Telekom, Vodafone DE, and O2.' },
      { slug: 'twilio', name: 'Twilio', outboundSmsUsd: 0.091, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Fastest developer setup', notes: 'Best-in-class docs and Verify SDK, but highest base per-SMS rate.' },
    ],
    faqs: [
      {
        question: 'Which SMS API is best for OTP login messages in Germany?',
        answer: 'For OTP login messages in Germany, Sinch, Infobip, and Vonage offer the fastest direct carrier routes, while Telnyx and Plivo offer 20%–25% lower per-SMS rates with reliable Alphanumeric Sender ID support.',
      },
      {
        question: 'Which SMS API supports Alphanumeric Sender ID in Germany?',
        answer: 'Twilio, Plivo, Vonage, Telnyx, Sinch, and Infobip all support dynamic Alphanumeric Sender IDs (up to 11 alphanumeric characters) for German numbers without mandatory pre-registration.',
      },
      {
        question: 'Why is SMS API pricing in Germany higher than in the US?',
        answer: 'German mobile network operators (Telekom, Vodafone, Telefónica O2) charge higher wholesale A2P termination fees than US carriers, resulting in typical API rates of $0.068–$0.091 per SMS segment.',
      },
    ],
  },
  {
    slug: 'uk',
    country: 'United Kingdom',
    code: 'UK',
    title: 'Compare SMS API Pricing for UK Numbers (2026) | Deliverability & Rates',
    h1: 'SMS API Pricing & Deliverability for the UK (2026)',
    description: 'Compare SMS API pricing for sending to UK numbers across Twilio, Plivo, Vonage, Telnyx, Sinch & ClickSend. Includes UK deliverability, Sender ID registration & Ofcom rules.',
    intro: 'UK SMS pricing sits roughly halfway between US and continental Europe rates. With Ofcom and the Mobile Ecosystem Forum (MEF) tightening Sender ID protection against smishing, selecting a provider with clean UK direct binds is critical for high deliverability.',
    senderIdSummary: 'Alphanumeric Sender IDs are widely supported across UK networks (EE, O2, Three, Vodafone). Brands sending financial or high-trust OTPs should register on the MEF SMS SenderID Protection Registry.',
    complianceSummary: 'UK messaging is governed by UK GDPR and PECR (Privacy and Electronic Communications Regulations). Promotional SMS requires prior opt-in and an easy STOP opt-out path.',
    deliverabilitySummary: 'Providers with direct UK operator binds (Vonage, Sinch, Plivo, Twilio) consistently achieve 98%+ delivery rates to UK mobile numbers, avoiding international grey-route blocks.',
    rates: [
      { slug: 'telnyx', name: 'Telnyx', outboundSmsUsd: 0.032, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Lowest cost UK transactional SMS', notes: 'Own carrier network with competitive UK local termination.' },
      { slug: 'plivo', name: 'Plivo', outboundSmsUsd: 0.036, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'SaaS alerts & 2FA at scale', notes: 'Strong UK Tier-1 coverage with predictable pricing.' },
      { slug: 'clicksend', name: 'ClickSend', outboundSmsUsd: 0.038, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'SMB broadcasts & dashboards', notes: 'Easy dashboard + API with volume tier discounts.' },
      { slug: 'sinch', name: 'Sinch', outboundSmsUsd: 0.041, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'High-deliverability UK retail & OTP', notes: 'Direct UK MNO connectivity and high throughput.' },
      { slug: 'vonage', name: 'Vonage', outboundSmsUsd: 0.044, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Global + UK Verify workflows', notes: 'Reliable UK routes and strong Verify fraud shield.' },
      { slug: 'twilio', name: 'Twilio', outboundSmsUsd: 0.048, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Developer velocity & tooling', notes: 'Premium pricing but unmatched SDK ecosystem.' },
    ],
    faqs: [
      {
        question: 'Which SMS API has the best deliverability in the UK?',
        answer: 'Sinch, Vonage, Plivo, and Twilio maintain direct Tier-1 binds to major UK networks (EE, O2, Vodafone, Three), delivering 98%+ completion rates for OTP and transactional alerts.',
      },
      {
        question: 'How much does it cost to send SMS to UK numbers via API?',
        answer: 'Published UK outbound SMS API rates in 2026 range from roughly $0.032/SMS (Telnyx) and $0.036/SMS (Plivo) up to $0.048/SMS (Twilio), with volume discounts available above 100k messages/month.',
      },
      {
        question: 'Do I need a UK phone number to send SMS in the UK?',
        answer: 'For one-way OTPs and alerts, you can use an Alphanumeric Sender ID without buying a UK number. For two-way messaging (receiving replies), you will need a UK virtual mobile number (VMN) or short code.',
      },
    ],
  },
  {
    slug: 'spain',
    country: 'Spain',
    code: 'ES',
    title: 'Compare SMS API Pricing for Spain (2026): High-Volume Rates & Delivery',
    h1: 'Best SMS API Providers & Pricing for Spain (2026)',
    description: 'Compare SMS API pricing for high-volume messages in Spain. Side-by-side rates, delivery rates, Spanish carrier routing & Alphanumeric Sender ID rules for 2026.',
    intro: 'High-volume SMS in Spain (Movistar, Orange, Vodafone ES, Yoigo) requires careful vendor selection: retail rates vary by more than 40% between providers, and accented Spanish characters (á, é, í, ó, ú, ñ) can accidentally trigger Unicode encoding and double your message cost.',
    senderIdSummary: 'Dynamic Alphanumeric Sender IDs are supported on Spanish networks, though pre-registration is recommended for high-volume enterprise campaigns to prevent carrier filtering.',
    complianceSummary: 'Spanish A2P SMS falls under EU GDPR and LSSI-CE (Law on Information Society Services). Commercial messages require prior consent and clear sender identification.',
    deliverabilitySummary: 'Direct connections into Movistar, Vodafone, and Orange Spain are essential for high-volume campaigns. Avoid unverified international hops that get throttled during peak retail events.',
    rates: [
      { slug: 'telnyx', name: 'Telnyx', outboundSmsUsd: 0.056, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'High-volume Spanish campaigns', notes: 'Strong wholesale economics for 100k+ monthly volume.' },
      { slug: 'plivo', name: 'Plivo', outboundSmsUsd: 0.062, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'SaaS & e-commerce notifications', notes: 'Reliable Spanish routing with automated volume tiers.' },
      { slug: 'sinch', name: 'Sinch', outboundSmsUsd: 0.065, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Highest Spanish delivery rates', notes: 'Direct EU carrier partnerships across major Spanish MNOs.' },
      { slug: 'infobip', name: 'Infobip', outboundSmsUsd: 0.069, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Enterprise omnichannel in Spain', notes: 'Local European presence with SLA-backed delivery.' },
      { slug: 'vonage', name: 'Vonage', outboundSmsUsd: 0.074, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'OTP & Verify fallback', notes: 'Solid European network and straightforward SDKs.' },
      { slug: 'twilio', name: 'Twilio', outboundSmsUsd: 0.083, alphanumericSenderId: 'Supported (Dynamic)', otpBestFor: 'Rapid prototyping & global apps', notes: 'Higher base rate in Spain; negotiate committed-use discounts.' },
    ],
    faqs: [
      {
        question: 'Which SMS API has the best delivery rates in Spain?',
        answer: 'Sinch, Infobip, and Plivo provide direct routes into Movistar, Orange, and Vodafone Spain, delivering the highest completion rates for high-volume alerts and OTPs.',
      },
      {
        question: 'How can I reduce high-volume SMS API costs in Spain?',
        answer: 'First, compare providers with lower EU termination rates such as Telnyx ($0.056) or Plivo ($0.062) versus Twilio ($0.083). Second, watch for Spanish accented characters like á, í, ó, ú that switch encoding from GSM-7 (160 chars) to UCS-2 (70 chars) and double segment count.',
      },
      {
        question: 'Is Alphanumeric Sender ID supported in Spain?',
        answer: 'Yes. Most Tier-1 SMS APIs support Alphanumeric Sender IDs in Spain for one-way transactional and promotional SMS.',
      },
    ],
  },
  {
    slug: 'us',
    country: 'United States',
    code: 'US',
    title: 'US SMS API Pricing Comparison (2026): Per-SMS Rates, 10DLC & Carrier Fees',
    h1: 'US SMS API Pricing Comparison (2026)',
    description: 'Compare US SMS API pricing across Telnyx, Bandwidth, Plivo, AWS SNS, Vonage & Twilio. Includes A2P 10DLC fees, carrier surcharges & volume savings.',
    intro: 'The United States has the lowest base per-SMS API rates in the world ($0.0040–$0.0079), but total cost depends heavily on A2P 10DLC registration fees, carrier pass-through surcharges, and phone number monthly rental.',
    senderIdSummary: 'Alphanumeric Sender IDs are NOT supported in the United States. All A2P SMS must be sent from a registered 10DLC local number, verified Toll-Free number, or dedicated Short Code.',
    complianceSummary: 'US A2P SMS requires TCPA opt-in compliance, CTIA messaging guidelines, and mandatory A2P 10DLC Brand + Campaign registration through The Campaign Registry (TCR).',
    deliverabilitySummary: 'Unregistered 10DLC traffic is blocked or heavily penalized by AT&T and T-Mobile. Registered campaigns on Tier-1 aggregators (Bandwidth, Telnyx, Twilio, Plivo) achieve 99% deliverability.',
    rates: [
      { slug: 'bandwidth', name: 'Bandwidth', outboundSmsUsd: 0.004, alphanumericSenderId: 'Not supported', otpBestFor: 'Direct carrier economics at scale', notes: 'Owns its US network; ideal for 500k+ monthly SMS.' },
      { slug: 'telnyx', name: 'Telnyx', outboundSmsUsd: 0.004, alphanumericSenderId: 'Not supported', otpBestFor: 'Developers wanting lowest US cost', notes: 'Self-serve 10DLC onboarding and $0.004 base rate.' },
      { slug: 'plivo', name: 'Plivo', outboundSmsUsd: 0.005, alphanumericSenderId: 'Not supported', otpBestFor: 'Best Twilio drop-in replacement', notes: '37% cheaper base rate than Twilio with clean APIs.' },
      { slug: 'aws-sns', name: 'AWS SNS', outboundSmsUsd: 0.00645, alphanumericSenderId: 'Not supported', otpBestFor: 'AWS-native backend alerts', notes: 'Zero extra vendor overhead if already on AWS.' },
      { slug: 'vonage', name: 'Vonage', outboundSmsUsd: 0.0073, alphanumericSenderId: 'Not supported', otpBestFor: 'Enterprise omnichannel + Verify', notes: 'Strong global reach alongside US 10DLC support.' },
      { slug: 'twilio', name: 'Twilio', outboundSmsUsd: 0.0079, alphanumericSenderId: 'Not supported', otpBestFor: 'Fastest DX & richest ecosystem', notes: 'Industry benchmark DX; carrier fees billed separately.' },
    ],
    faqs: [
      {
        question: 'What is the cheapest US SMS API in 2026?',
        answer: 'Telnyx and Bandwidth offer the lowest published US outbound SMS rates at $0.0040/SMS, followed by Plivo at $0.0050/SMS — saving 37%–49% compared to Twilio ($0.0079/SMS).',
      },
      {
        question: 'How much do US carrier surcharges add to SMS API pricing?',
        answer: 'US carrier pass-through surcharges typically add $0.0020 to $0.0040 per SMS segment on top of the provider base rate, depending on the recipient carrier (AT&T, T-Mobile, Verizon) and number type.',
      },
      {
        question: 'Can I use an Alphanumeric Sender ID in the US?',
        answer: 'No. US carriers do not support Alphanumeric Sender IDs. You must send from a registered 10DLC local number, a verified Toll-Free number, or a Short Code.',
      },
    ],
  },
  {
    slug: 'india',
    country: 'India',
    code: 'IN',
    title: 'Compare SMS API Pricing for India (2026): DLT Compliance, OTP & Rates',
    h1: 'SMS API Pricing & DLT Guide for India (2026)',
    description: 'Compare SMS API pricing for India across Plivo, AWS SNS, Sinch, Infobip, Vonage & Twilio. Includes TRAI DLT registration requirements & international vs local routes.',
    intro: 'India has massive OTP and transactional SMS volume, and TRAI DLT (Distributed Ledger Technology) regulations strictly govern every A2P message. Pricing differs sharply between domestic DLT-registered routes and international fallback routes.',
    senderIdSummary: 'India requires a 6-character Alphanumeric Sender ID (Header) registered on a TRAI-approved DLT portal (Jio, Airtel, Vodafone Idea, BSNL) alongside approved message templates.',
    complianceSummary: 'Every entity sending A2P SMS in India must register its Entity ID, Sender Header, and exact Content Templates on a DLT portal. Unregistered templates are automatically rejected by Indian operators.',
    deliverabilitySummary: 'Once DLT Entity ID and Template IDs are passed in your API payload, Tier-1 providers with local Indian operator binds deliver OTPs in 2–5 seconds.',
    rates: [
      { slug: 'aws-sns', name: 'AWS SNS', outboundSmsUsd: 0.0026, alphanumericSenderId: 'Pre-registration required', otpBestFor: 'AWS workloads with DLT setup', notes: 'Very low domestic India rate when DLT IDs are configured.' },
      { slug: 'plivo', name: 'Plivo', outboundSmsUsd: 0.0055, alphanumericSenderId: 'Pre-registration required', otpBestFor: 'High-volume Indian SaaS & OTP', notes: 'Strong Indian engineering & local DLT onboarding support.' },
      { slug: 'sinch', name: 'Sinch', outboundSmsUsd: 0.0075, alphanumericSenderId: 'Pre-registration required', otpBestFor: 'Enterprise banking & e-commerce', notes: 'Direct binds to Indian Tier-1 carriers.' },
      { slug: 'infobip', name: 'Infobip', outboundSmsUsd: 0.0085, alphanumericSenderId: 'Pre-registration required', otpBestFor: 'Omnichannel India + global', notes: 'Dedicated DLT compliance assistance for enterprises.' },
      { slug: 'vonage', name: 'Vonage', outboundSmsUsd: 0.012, alphanumericSenderId: 'Pre-registration required', otpBestFor: 'Global apps expanding to India', notes: 'Unified API across India and 190+ countries.' },
      { slug: 'twilio', name: 'Twilio', outboundSmsUsd: 0.018, alphanumericSenderId: 'Pre-registration required', otpBestFor: 'Global apps standardizing on Twilio', notes: 'Higher India per-SMS cost; supports DLT parameters.' },
    ],
    faqs: [
      {
        question: 'Is DLT registration mandatory to send SMS in India?',
        answer: 'Yes. TRAI requires all businesses sending commercial or transactional SMS to Indian numbers to register their Entity ID, 6-character Sender Header, and Content Templates on a DLT portal.',
      },
      {
        question: 'Which global SMS API is cheapest for India?',
        answer: 'AWS SNS and Plivo offer the lowest rates among global developer APIs for DLT-compliant Indian traffic, while Twilio is typically the most expensive per segment in India.',
      },
      {
        question: 'Can foreign companies send OTP SMS to India?',
        answer: 'Yes. Foreign entities can either register for DLT through an Indian operator portal or send via international A2P routes (which carry higher per-SMS pricing).',
      },
    ],
  },
];

export function getCountryPricing(slug: string): CountryPricingGuide | undefined {
  return COUNTRY_PRICING_GUIDES.find(c => c.slug === slug);
}
