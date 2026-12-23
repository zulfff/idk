export const contact = {
  github: "https://github.com/zulfff",
  medium: "https://medium.com/@FufuFaf1",
  linkedin: "https://www.linkedin.com/in/muhammad-arya-arjuna-habibulah/",
  hackerone: "https://hackerone.com/pelioro",
  email: "arjunaajalahla100@gmail.com",
};

export const sections = ["Home", "Research", "Work", "Expertise", "Notes", "Contact"] as const;

// Publication dates refer to public records. Severity varies by scoring source.
export const research = [
  {
    id: "CVE-2026-6325", date: "Jun 2026", project: "wolfSSL",
    title: "Out-of-bounds write in signature algorithm handling",
    description: "The code that prepares the signature algorithm list could write beyond its destination buffer. I reported the issue to wolfSSL, who fixed it in version 5.9.2.",
    source: "https://github.com/wolfSSL/wolfssl/pull/10204",
    label: "View fix",
  },
  {
    id: "CVE-2026-44518", date: "May 2026", project: "liboqs",
    title: "Buffer overread in XMSS verification",
    description: "The XMSS verifier could read past the end of a signature buffer. The maintainers added a length check and credited my report in the project advisory.",
    source: "https://github.com/open-quantum-safe/liboqs/security/advisories/GHSA-wf7v-fhxj-73m2",
    label: "Read advisory",
  },
  {
    id: "CVE-2026-5188", date: "Apr 2026", project: "wolfSSL",
    title: "Integer underflow in X.509 certificate parsing",
    description: "The original ASN.1 parser could lose track of the bytes remaining in a certificate’s Subject Alternative Name extension. This affected builds that opted into the older parser.",
    source: "https://github.com/wolfSSL/wolfssl/pull/10024",
    label: "View fix",
  },
  {
    id: "CVE-2026-3229", date: "Mar 2026", project: "wolfSSL",
    title: "Integer overflow in certificate chain allocation",
    description: "An allocation for a certificate chain could come up short and lead to heap corruption. Kunyuk and I reported this issue together. The affected code runs when an application loads certificates locally.",
    source: "https://github.com/wolfSSL/wolfssl/pull/9827",
    label: "View fix",
  },
];

// Contextual entries are separate from the published CVEs.
export const related = [
  {
    id: "GHSA-xv6c-h66p-6mfq", date: "Oct 2026", project: "liboqs",
    title: "LMS stateful signing and lock handling", status: "Advisory",
    description: "A GitHub advisory about lock handling in the LMS implementation. This entry links to the project’s disclosure and carries no separate CVE credit.",
    source: "https://github.com/open-quantum-safe/liboqs/security/advisories/GHSA-xv6c-h66p-6mfq",
    label: "Read advisory",
  },
  {
    id: "CVE-2026-104255", date: "", project: "liboqs",
    title: "Public record awaiting verification", status: "Pending",
    description: "I’m tracking this identifier separately until I can confirm the record and attribution. It is excluded from the published count.",
    source: "https://www.cve.org/CVERecord?id=CVE-2026-104255",
    label: "Check record",
  },
];

export const projects = [
  {
    name: "ARGUS", cover: "argus", tags: ["Rust", "eBPF / XDP", "VyOS", "SvelteKit"],
    description: "A Linux firewall that filters packets in the kernel and manages VyOS routers from a Rust control plane.",
    url: "https://github.com/zulfff/argus",
  },
  {
    name: "FortressWAF", cover: "fortress", tags: ["Open source", "WAF", "API security"],
    description: "I contribute to a self-hosted firewall and API gateway that inspects web requests, including GraphQL and WebSocket traffic.",
    url: "https://github.com/FortressCommunity/FortressWAF",
  },
  {
    name: "Medtive Studio", cover: "medtive", tags: ["Full stack", "Payments", "CI/CD"],
    description: "My storefront for digital assets. I built the payment flow, admin tools and deployment pipeline.",
    url: "https://medtivestudio.my.id",
  },
];

export const articles = [
  {
    date: "Aug 2026", title: "The bug behind the bug",
    subtitle: "Why I went back to the liboqs LMS verifier after the first fix.",
    url: contact.medium + "/the-bug-behind-the-bug-a-second-out-of-bounds-read-in-liboqs-lms-verifier-cf2dd57e55bd",
  },
  {
    date: "Apr 2026", title: "My experience hunting bugs in wolfSSL",
    subtitle: "What it took to get from a local crash to a public disclosure.",
    url: contact.medium + "/wolfssl-hunting-experience-a-gen-z-bug-hunters-story-23dedc4edb18",
    translation: contact.medium + "/wolfssl-hunting-experience-cerita-dari-seorang-bug-hunter-pengangguran-v-5b51cd55cefe",
  },
  {
    date: "Jun 2025", title: "My first NASA.gov find",
    subtitle: "The story behind my first accepted report on a NASA site.",
    url: contact.medium + "/chasing-a-valid-in-the-stars-my-first-nasa-gov-find-cecdb9c29c35",
  },
  {
    date: "Jun 2025", title: "A race condition that led to privilege escalation",
    subtitle: "How a workflow ended up in another user’s workspace.",
    url: contact.medium + "/race-condition-that-leads-to-privilege-escalation-b2f5ef484768",
  },
];

export const expertise: Array<[string, string[]]> = [
  ["Security Research", ["Vulnerability Research", "Source Code Auditing", "Fuzzing", "Application Security", "Responsible Disclosure", "Root Cause Analysis"]],
  ["Programming", ["Rust", "Python", "TypeScript", "JavaScript"]],
  ["Security & Debugging Tools", ["Burp Suite", "GDB", "Nuclei", "WPScan", "httpx", "Katana", "Linux security tooling"]],
  ["Infrastructure", ["Linux", "Networking", "Docker", "VPS Administration", "CI/CD", "eBPF / XDP"]],
];

