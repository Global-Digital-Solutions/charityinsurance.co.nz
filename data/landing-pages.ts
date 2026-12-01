export interface LandingPage {
  slug: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  intro: string;
  heroImage: string;
  keyPoints: string[];
  whyUs: string;
  relatedOrgs: string[];
  coverageAngle: string;
  cta: string;
}

export const landingPages: LandingPage[] = [
  {
    slug: 'nfp-insurance',
    metaTitle: 'Not for Profit Insurance | Get a Quote Today',
    metaDesc:
      'Compare not-for-profit insurance from leading brokers. Public liability, D&O, property and more for charities and trusts. Get a Quote today.',
    h1: 'Not for Profit Insurance',
    intro:
      'Not-for-profit organisations face unique risks that standard commercial policies rarely address well. From volunteer liability and property damage to trustee exposure and event cancellation, the breadth of cover your organisation needs depends on its size, activities, and governance structure. Our panel of Registered Financial Service Providers specialises in tailoring insurance solutions for charities, incorporated societies, community trusts, and every kind of mission-driven group.',
    heroImage: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a',
    keyPoints: [
      'Public liability cover for activities involving members, volunteers, and the public',
      'Trustees and Officers (D&O) protection covering governance decisions and statutory breaches',
      'Property and contents cover for owned or leased premises and equipment',
      'Employment practices liability for paid staff and volunteer management disputes',
      'Cyber liability cover as charities increasingly handle donor and beneficiary data',
      'Fidelity/crime cover protecting against internal theft or fraud',
    ],
    whyUs:
      'charityinsurance.co.nz connects not-for-profit organisations with brokers who understand the sector inside out — from Charities Act obligations to Incorporated Societies Act re-registration requirements. We compare cover across the market so you get the right policy at a competitive premium, without wading through generic commercial product disclosures. Get a Quote and a specialist will be in touch within one business day.',
    relatedOrgs: [
      'registered-charities',
      'community-groups-trusts',
      'foundations-trusts',
      'social-services',
    ],
    coverageAngle:
      'Public liability is the single most important starting point for most not-for-profit organisations. Whether you run a community drop-in centre, coordinate volunteers at outdoor events, or provide social services in clients\' homes, a liability claim can easily exceed $1 million once legal costs are included. Many funders and venue hirers now require a current certificate of currency before approving grants or booking agreements, making adequate public liability cover both a financial safeguard and a practical operational necessity.',
    cta: 'Get a Quote',
  },
  {
    slug: 'incorporated-society-insurance',
    metaTitle: 'Incorporated Society Insurance | IS Act 2022',
    metaDesc:
      'Insurance for incorporated societies under the IS Act 2022. Officer duties are now statutory — protect your committee with D&O cover. Get a Quote.',
    h1: 'Incorporated Society Insurance',
    intro:
      'The Incorporated Societies Act 2022 introduced significant changes for the approximately 24,000 incorporated societies that operate across the country, with all existing societies required to re-register under the new Act by the 5 April 2026 deadline. The Act codifies officer duties — including duties of care, to act in good faith, and to avoid conflicts of interest — making committee members personally accountable in ways the old 1908 Act never did. Insurance that covers these new statutory exposures is no longer optional; it is a governance essential.',
    heroImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    keyPoints: [
      'Officers & Directors (D&O) cover aligned with the new statutory officer duties under the IS Act 2022',
      'Public liability for members, volunteers, events, and third parties',
      'Cover for the personal liability of committee members who were previously unprotected under the 1908 Act',
      'Employment practices liability for societies with paid staff',
      'Property and equipment cover for clubrooms, gear, and leased premises',
      'Legal defence costs cover — often the largest expense in any complaint or claim',
    ],
    whyUs:
      'Our broker panel has closely followed the IS Act 2022 changes and understands how the new officer duty provisions interact with D&O and professional indemnity policies. If your society completed re-registration before the April 2026 deadline, now is the right moment to review whether your insurance has kept pace with your new legal obligations. charityinsurance.co.nz makes that review straightforward — one form, multiple specialists.',
    relatedOrgs: [
      'sports-clubs',
      'community-groups-trusts',
      'arts-culture',
      'environmental-conservation',
    ],
    coverageAngle:
      'Directors and Officers (D&O) liability — sometimes called Trustees and Officers cover for not-for-profit entities — is the cover most urgently relevant under the IS Act 2022. Officers of re-registered societies can now be held personally liable for breaching their statutory duties, even where they acted without personal financial gain. D&O policies cover the legal costs and damages arising from such claims, protecting committee members\' personal assets. Given that most incorporated society committees are staffed by unpaid volunteers, personal exposure of this kind is a genuine deterrent to good governance participation — and the right D&O policy removes that barrier.',
    cta: 'Get a Quote',
  },
  {
    slug: 'sports-club-insurance',
    metaTitle: 'Sports Club Insurance | charityinsurance.co.nz',
    metaDesc:
      'Insurance for sports clubs and associations — public liability, property, volunteers, and D&O cover. Compare brokers. Get a Quote today.',
    h1: 'Sports Club Insurance',
    intro:
      'Sports clubs and regional associations carry risks that sit at the intersection of public liability, property, employment law, and volunteer management — often with stretched budgets and committee members who rotate annually. Whether your club runs weekend competitions at a local ground, manages a clubroom, or coordinates hundreds of junior members, the right insurance package needs to match your specific activities and governance structure. Specialist brokers understand the difference between match-day liability and an administration error by a committee member, and they can package cover accordingly.',
    heroImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211',
    keyPoints: [
      'Public liability for matches, training, club events, and member activities',
      'Premises and contents cover for clubrooms, equipment sheds, and hired facilities',
      'Voluntary workers\' accident cover — ACC does not cover all volunteer injury scenarios',
      'Officers and Trustees cover protecting committee members from personal liability',
      'Equipment and sports gear cover for theft, damage, and transit',
      'Event cancellation cover for tournaments, galas, and fundraising functions',
    ],
    whyUs:
      'charityinsurance.co.nz works with brokers who understand national sports bodies\' requirements, venue-owner insurance conditions, and the specific risks of community sport at junior and senior levels. We make it easy to compare policies without navigating jargon-heavy product schedules on your own. Get a Quote and connect with a specialist who knows the sports sector.',
    relatedOrgs: [
      'sports-clubs',
      'youth-organisations',
      'community-groups-trusts',
    ],
    coverageAngle:
      'Public liability is the cornerstone of any sports club policy. A visiting spectator who trips on uneven ground, a junior player injured by a piece of club equipment, or a neighbouring property damaged during a match — these are real scenarios where a club without adequate liability cover could face a judgment it cannot pay. Many national sport associations and local councils require affiliated clubs to carry a minimum public liability limit (commonly $2 million or $5 million) as a condition of ground access or registration. Getting the right limit, with the right activity extensions, is where specialist broker advice makes a material difference.',
    cta: 'Get a Quote',
  },
  {
    slug: 'church-insurance',
    metaTitle: 'Church Insurance | Religious Organisation Cover',
    metaDesc:
      'Specialist insurance for churches and religious organisations — property, public liability, pastoral liability, and D&O. Get a Quote today.',
    h1: 'Church Insurance',
    intro:
      'Churches and religious organisations operate across a uniquely wide range of activities — regular worship services, community outreach programmes, childcare and youth groups, heritage property management, and commercial premises leasing — often with a blend of employed staff, ordained ministers, and large volunteer cohorts. Generic commercial policies frequently exclude pastoral liability, counselling exposures, and heritage property replacement clauses that faith communities specifically need. Specialist brokers who understand the denominational structure and property ownership models of religious organisations can structure cover that is both comprehensive and cost-effective.',
    heroImage: 'https://images.unsplash.com/photo-1438032005730-c779502df39b',
    keyPoints: [
      'Property cover for heritage buildings, including agreed-value options for irreplaceable structures',
      'Public liability for services, community programmes, and property used by third parties',
      'Pastoral liability covering counselling and ministerial duties',
      'Youth group and childcare programme liability extensions',
      'Management liability protecting elders, vestries, and church boards',
      'Fidelity cover against misappropriation of donated funds',
    ],
    whyUs:
      'charityinsurance.co.nz connects churches and faith communities with brokers who have placed cover for denominations ranging from small independent congregations to multi-site national churches. The right broker understands your governance structure — whether that is a board of elders, a vestry, or a denominational trust — and ensures your policy reflects it accurately. Get a Quote and speak with a specialist today.',
    relatedOrgs: [
      'churches-religious',
      'community-groups-trusts',
      'marae-iwi-trusts',
    ],
    coverageAngle:
      'Heritage property cover is the single most complex insurance challenge for many older churches. Standard commercial material damage policies are typically written on a "new for old" replacement basis using modern construction costs, but many heritage buildings cannot legally be replaced with an equivalent structure — and the heritage reinstatement cost can be several times a standard rebuild figure. Specialist underwriters offer agreed-value heritage property policies that take the actual heritage reinstatement costs into account, preventing a situation where a claim settlement falls dramatically short of what rebuilding actually requires.',
    cta: 'Get a Quote',
  },
  {
    slug: 'volunteer-organisation-insurance',
    metaTitle: 'Volunteer Organisation Insurance | Get a Quote',
    metaDesc:
      'Insurance for volunteer organisations. Covers ACC gaps, personal accident for volunteers, public liability, and D&O. Get a Quote today.',
    h1: 'Volunteer Organisation Insurance',
    intro:
      'Volunteer-driven organisations sit in a complex position when it comes to injury cover: ACC provides some protection for workplace injuries, but volunteers are not employees, and the cover they receive under ACC can be incomplete or contested in certain circumstances. Beyond personal injury, volunteer organisations need public liability cover for any harm caused to third parties during activities, and management liability cover for the governance decisions made by unpaid committee members who give their time freely. Getting the right mix of cover is essential for protecting both your volunteers and the people your organisation serves.',
    heroImage: 'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8',
    keyPoints: [
      'Voluntary workers\' personal accident cover filling gaps not addressed by ACC',
      'Public liability for activities, outreach programmes, and community events',
      'Property cover for equipment, supplies, and vehicles used by volunteers',
      'Management liability protecting volunteer committee members from personal claims',
      'Cover for volunteers working in high-risk environments such as conservation, social services, or disaster relief',
      'Group personal accident policies providing lump-sum benefits for serious injury or death',
    ],
    whyUs:
      'charityinsurance.co.nz works with brokers who understand that volunteers are the backbone of community organisations — and that their wellbeing needs to be protected properly. We help organisations assess their ACC coverage gaps and arrange supplementary policies that give volunteers real peace of mind. Get a Quote and a specialist will assess your organisation\'s specific volunteer profile.',
    relatedOrgs: [
      'community-groups-trusts',
      'social-services',
      'environmental-conservation',
      'animal-welfare',
    ],
    coverageAngle:
      'ACC covers treatment costs and a portion of lost earnings for work-related injuries, but for unpaid volunteers this "lost earnings" component is effectively zero — and many volunteers do not realise their cover under ACC may be limited or disputed if the activity falls outside narrowly defined "work" categories. A voluntary workers\' personal accident policy fills this gap by providing lump-sum payments for permanent disability, death benefits, and weekly compensation during recovery, regardless of ACC status. For organisations that rely on volunteer goodwill, offering this protection is both an ethical responsibility and a practical recruitment and retention tool.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-public-liability',
    metaTitle: 'Charity Public Liability Insurance | Compare',
    metaDesc:
      'Compare charity public liability insurance. Essential cover for events, premises, and activities. Registered Financial Service Providers. Get a Quote.',
    h1: 'Charity Public Liability Insurance',
    intro:
      'Public liability insurance protects your charity against claims from third parties — members of the public, attendees, contractors, or neighbours — who suffer injury or property damage as a result of your organisation\'s activities. For charities that run events, operate premises, deliver outreach programmes, or use volunteers in the community, this is the most fundamental layer of protection required. Funders, councils, and venue operators commonly require a current certificate of currency before approving grants or facility use agreements.',
    heroImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6',
    keyPoints: [
      'Third-party bodily injury and property damage cover for all charity activities',
      'Events and functions extensions covering temporary venues, marquees, and outdoor activities',
      'Products liability for organisations that manufacture, sell, or distribute goods',
      'Contractual liability cover for indemnities given to councils, funders, and landlords',
      'Cover for hired and borrowed equipment and third-party property in your care',
      'Limits from $1 million to $20 million available depending on activity risk profile',
    ],
    whyUs:
      'charityinsurance.co.nz works with Registered Financial Service Providers who specialise in pricing charity public liability based on the actual risk profile of your activities — not a generic "not-for-profit" category. That means smaller charities with low-risk activities pay appropriately lower premiums, while high-activity organisations get the higher limits they genuinely need. Get a Quote to receive a comparison across multiple insurers.',
    relatedOrgs: [
      'registered-charities',
      'sports-clubs',
      'community-groups-trusts',
      'arts-culture',
    ],
    coverageAngle:
      'Event-related public liability is the area where most charity claims occur. A food stall at a fundraising fair, a temporary stage at a community concert, a crowd gathered at a charity walk — each scenario creates third-party exposure that your standard premises liability may not automatically extend to cover. Event-specific extensions or blanket charity public liability policies with event clauses ensure that your cover follows your activities, not just your fixed address. Always confirm with your broker that temporary structures, hired equipment, and activities at third-party premises are explicitly included in your policy wording.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-trustee-liability',
    metaTitle: 'Charity Trustee Liability Insurance | D&O',
    metaDesc:
      'Protect charity trustees and officers from personal liability. Covers governance decisions, Charities Act breaches, and legal defence costs. Get a Quote.',
    h1: 'Charity Trustee Liability Insurance',
    intro:
      'Charity trustees and officers carry significant personal responsibility — and personal exposure — for the governance decisions they make in their unpaid roles. The Charities Amendment Act 2023 expanded the definition of "officer" to capture a broader range of governance participants, meaning more individuals are now formally accountable under the Act than previously understood. Without Trustees and Officers (T&O) or Directors and Officers (D&O) insurance, a successful claim against a trustee or officer could result in personal financial loss for someone who volunteered their time and expertise in good faith.',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
    keyPoints: [
      'Personal liability cover for trustees, officers, and directors named in claims',
      'Legal defence costs, which typically dwarf any eventual settlement or judgment',
      'Coverage for governance decisions challenged by members, employees, regulators, or third parties',
      'Employment practices liability for wrongful dismissal, discrimination, and harassment claims',
      'Cover aligned with the expanded officer definition under the Charities Amendment Act 2023',
      'Run-off cover for former trustees who face claims after leaving their roles',
    ],
    whyUs:
      'charityinsurance.co.nz connects charities with brokers who understand the specific governance obligations under the Charities Act and Incorporated Societies Act — and who can structure T&O policies that genuinely reflect those obligations. Good volunteer trustees should never have to worry about personal financial exposure; the right policy ensures they do not. Get a Quote to protect your board.',
    relatedOrgs: [
      'registered-charities',
      'foundations-trusts',
      'aged-care-organisations',
      'hospices-health-charities',
    ],
    coverageAngle:
      'Legal defence costs are the most immediate risk for charity trustees facing a complaint or investigation. Even a claim that is ultimately unsuccessful can cost tens of thousands of dollars in legal fees before it is resolved. T&O and D&O policies pay these costs — subject to the policy terms — from the moment a claim is notified, rather than leaving the trustee to fund their own defence and seek reimbursement later. For charities that rely on attracting experienced governance talent, being able to demonstrate that robust D&O cover is in place is an increasingly important part of board recruitment.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-event-insurance',
    metaTitle: 'Charity Event Insurance | Cover for Events',
    metaDesc:
      'Event insurance for charity fundraisers, galas, community events, and tournaments. Cancellation, liability, and equipment cover. Get a Quote.',
    h1: 'Charity Event Insurance',
    intro:
      'Fundraising events — galas, fun runs, auctions, concerts, tournaments, and community fairs — are central to many charities\' revenue models, but they carry material financial and liability risks that standard annual policies may not fully address. Event-specific insurance, or a charity public liability policy with comprehensive event extensions, ensures that cancellation losses, third-party injury claims, equipment damage, and personal accident exposures are all accounted for before your event opens its doors. The last thing any organiser needs after a successful fundraiser is an uninsured claim eroding the proceeds.',
    heroImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
    keyPoints: [
      'Event cancellation and postponement cover for adverse weather, venue failure, or key person unavailability',
      'Public liability for event attendees, performers, contractors, and the general public',
      'Equipment and hired property cover for staging, audio-visual gear, and catering equipment',
      'Personal accident cover for event volunteers and staff',
      'Prize indemnity insurance for hole-in-one competitions, raffles, and prize draws',
      'Liquor liability extensions for events where alcohol is served',
    ],
    whyUs:
      'charityinsurance.co.nz works with brokers who can arrange single-event policies for one-off occasions or annual event programmes that cover all events within a 12-month schedule under a single premium. Either way, our specialists work around your event calendar, not the other way around. Get a Quote at least four weeks before your event to allow adequate time for underwriting.',
    relatedOrgs: [
      'sports-clubs',
      'arts-culture',
      'community-groups-trusts',
      'churches-religious',
    ],
    coverageAngle:
      'Event cancellation cover is often overlooked until it is too late. For a charity whose annual gala raises a significant portion of its operating budget, cancellation due to a severe weather event, venue damage, or a key performer pulling out can represent a devastating financial blow — particularly when non-refundable deposits, venue hire fees, and marketing costs have already been committed. Event cancellation policies reimburse these sunk costs and, where applicable, can also cover the projected net revenue that the event was expected to generate. Given that most policies require purchase well in advance of the event date, early arrangement is critical.',
    cta: 'Get a Quote',
  },
  {
    slug: 'compare-charity-insurance',
    metaTitle: 'Compare Charity Insurance Providers | Quotes',
    metaDesc:
      'Compare charity insurance from Chubb, AIG, Zurich, Berkley and more. Registered Financial Service Providers find the best policy for your organisation.',
    h1: 'Compare Charity Insurance Providers',
    intro:
      'The charity insurance market is served by a number of specialist underwriters — including Chubb, AIG, Zurich, and Berkley — each with different policy wordings, exclusions, pricing models, and appetite for different types of organisations. Comparing them without expert guidance is time-consuming and easy to get wrong; a policy that looks cheaper at headline premium may have narrower cover, lower sub-limits, or tighter exclusions that only become apparent at claim time. A specialist broker compares the market on your behalf and presents options with transparent differences highlighted.',
    heroImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf',
    keyPoints: [
      'Chubb: strong D&O and management liability products with broad policy wordings',
      'AIG: comprehensive not-for-profit packages including cyber and employment practices',
      'Zurich: competitive public liability and property options for mid-to-large charities',
      'Berkley: specialist social services and aged care sector underwriting capacity',
      'Broker access to Lloyd\'s of London wordings for specialist or high-value risks',
      'Annual market reviews ensure your premium stays competitive as your organisation grows',
    ],
    whyUs:
      'charityinsurance.co.nz connects you with Registered Financial Service Providers who have panel access to all major charity insurance underwriters — not just one or two preferred insurers. That means genuine market comparison, not a rebadged single-carrier product. Our brokers work on commission paid by the insurer, so there is no additional cost to you for the comparison service. Get a Quote to start the comparison process.',
    relatedOrgs: [
      'registered-charities',
      'foundations-trusts',
      'social-services',
    ],
    coverageAngle:
      'Policy wording quality is the most important — and most overlooked — factor when comparing charity insurance providers. Two policies at similar premium levels can have dramatically different outcomes at claim time depending on how they define "occurrence," whether defence costs are inside or outside the limit of liability, and what prior acts coverage they provide for trustees who joined after a potential governance issue arose. A specialist broker reads the policy wordings side by side, not just the product comparison sheets, and can advise on which wordings offer materially better protection for your specific governance and operational risk profile.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-insurance-auckland',
    metaTitle: 'Charity Insurance Auckland | Get a Quote',
    metaDesc:
      'Charity insurance for Auckland organisations. Compare brokers covering public liability, D&O, property and events across the Auckland region. Get a Quote.',
    h1: 'Charity Insurance for Auckland Organisations',
    intro:
      'Auckland is home to the largest concentration of registered charities and not-for-profit organisations in the country, operating across a wide spectrum of causes — from social services in South Auckland to arts organisations in the CBD, environmental groups on the urban fringes, and sports clubs spread across the super-city\'s 21 local board areas. The region\'s diverse population and complex funding landscape create equally diverse insurance needs, and specialist brokers with Auckland sector knowledge are best placed to match those needs to the right policy at the right price.',
    heroImage: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad',
    keyPoints: [
      'Public liability cover for activities across Auckland\'s many councils and venues',
      'Property cover calibrated for Auckland\'s commercial and heritage property market',
      'D&O and trustee liability for Auckland-based boards navigating the Charities Act',
      'Event cover for Auckland-based fundraisers, festivals, and community gatherings',
      'Cyber liability for organisations handling donor and client data under the Privacy Act 2020',
      'Broker relationships with insurers who understand Auckland\'s charity sector funding models',
    ],
    whyUs:
      'charityinsurance.co.nz works with Registered Financial Service Providers who are active in the Auckland charity market and understand the operational realities of running a not-for-profit across the region. Whether your organisation is based in Waitematā, Manukau, Waitākere, or anywhere across the super-city, our brokers can arrange and manage your insurance programme efficiently. Get a Quote to be connected with an Auckland-familiar specialist.',
    relatedOrgs: [
      'registered-charities',
      'social-services',
      'community-groups-trusts',
      'arts-culture',
    ],
    coverageAngle:
      'Property insurance is a particular priority for Auckland charities that own or lease premises in the region\'s high-value commercial property market. Replacement costs in Auckland are among the highest in the country, and many charities operating from leased premises do not realise their lease may require them to carry contents and glass cover at specified limits — with personal liability to the landlord for underinsurance. A specialist broker reviews your lease obligations as part of the policy design process, ensuring your property cover aligns with both your replacement cost exposure and your contractual requirements.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-insurance-wellington',
    metaTitle: 'Charity Insurance Wellington | Get a Quote',
    metaDesc:
      'Charity insurance for Wellington organisations. Specialists in not-for-profit liability, D&O, property, and event cover. Get a Quote today.',
    h1: 'Charity Insurance for Wellington Organisations',
    intro:
      'Wellington\'s compact geography and high concentration of government ministries, arts organisations, and advocacy groups creates a charity sector with distinctive characteristics — including close proximity to regulatory bodies, a strong tradition of community engagement, and a significant number of organisations that combine charitable status with policy influence. The seismic risk profile of the Wellington region also places specific demands on property insurance, particularly for older heritage buildings that house many established charities.',
    heroImage: 'https://images.unsplash.com/photo-1589802829985-817e51171b92',
    keyPoints: [
      'Seismic-risk-aware property cover for Wellington\'s older building stock',
      'Public liability for Wellington CBD events, community programmes, and advocacy activities',
      'D&O and management liability for Wellington-based boards and governance committees',
      'Event cover for Wellington\'s festival, arts, and community event calendar',
      'Employment practices liability for staff and volunteer management',
      'Cyber liability for advocacy and social services organisations handling sensitive data',
    ],
    whyUs:
      'charityinsurance.co.nz connects Wellington charities with Registered Financial Service Providers who understand the specific risks of operating in the capital — including the property underwriting implications of Wellington\'s earthquake hazard and the advocacy sector\'s distinctive governance and reputational exposure. Get a Quote to connect with a Wellington-familiar broker today.',
    relatedOrgs: [
      'registered-charities',
      'social-services',
      'community-groups-trusts',
    ],
    coverageAngle:
      'Seismic risk is the most important property insurance consideration for Wellington-based charities. Many older premises that house established community organisations have earthquake-prone building designations, and insurers price and sub-limit cover for these properties differently from standard commercial stock. Understanding your building\'s engineering assessment status, your landlord\'s insurance obligations, and the interaction between EQC and private top-up cover is essential for ensuring you are not left underinsured following a seismic event. Our broker panel includes specialists with Wellington earthquake risk expertise who can structure appropriate cover.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-insurance-christchurch',
    metaTitle: 'Charity Insurance Christchurch | Get a Quote',
    metaDesc:
      'Charity insurance for Christchurch organisations. Specialists in not-for-profit liability, D&O, and post-rebuild property cover. Get a Quote today.',
    h1: 'Charity Insurance for Christchurch Organisations',
    intro:
      'Christchurch\'s charity sector has been shaped profoundly by the experience of the 2010–2011 earthquakes and the subsequent rebuild — and many organisations have emerged from that period with a much clearer understanding of the importance of adequate, well-structured insurance. The rebuild environment has also brought a new wave of community initiatives and social enterprises into the sector, and these newer organisations need to build robust insurance programmes from the ground up. Specialist brokers with Canterbury region experience understand both the legacy property issues and the needs of post-rebuild organisations.',
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c',
    keyPoints: [
      'Property cover for Christchurch\'s post-rebuild commercial and community premises',
      'Public liability for community activities across Canterbury and the wider South Island',
      'D&O and trustee liability for Christchurch-based boards and committees',
      'Event cover for Christchurch\'s growing community and arts event calendar',
      'Earthquake and natural disaster extensions appropriate for the Canterbury region',
      'Insurance reviews for organisations that have changed premises or structure post-rebuild',
    ],
    whyUs:
      'charityinsurance.co.nz works with Registered Financial Service Providers who have walked alongside Canterbury charities through the rebuild process and understand the specific insurance history and property challenges of the region. If your organisation\'s insurance has not been thoroughly reviewed since the rebuild, now is the right time. Get a Quote and a specialist will assess your current cover.',
    relatedOrgs: [
      'registered-charities',
      'community-groups-trusts',
      'social-services',
    ],
    coverageAngle:
      'Post-rebuild property insurance in Christchurch requires careful attention to reinstatement values. The rebuild period saw significant construction cost escalation, and organisations that set their sums insured based on older valuations may now be materially underinsured — exposing them to averaging clauses that reduce claim payments proportionally. A specialist broker will recommend a current replacement cost valuation to establish the right sum insured, and will also review whether your policy includes a demolition and professional fees clause, which is essential if a future event requires partial or full demolition before rebuilding can begin.',
    cta: 'Get a Quote',
  },
  {
    slug: 'small-charity-insurance',
    metaTitle: 'Small Charity Insurance | Tier 4 Organisations',
    metaDesc:
      'Affordable insurance for small and micro charities. Tier 4 threshold is $140k expenses. Public liability, D&O, and property. Get a Quote today.',
    h1: 'Small Charity Insurance',
    intro:
      'Small and micro charities — those operating below Charities Services\' Tier 4 reporting threshold of $140,000 in annual expenses — are often the most under-insured segment of the sector. With limited budgets and volunteer committees who may not have insurance expertise, small charities frequently operate without adequate public liability cover, no trustee protection, and no contingency for property damage or a legal dispute. The good news is that appropriately sized policies for small charities are genuinely affordable — often costing less per year than a single event venue hire.',
    heroImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c',
    keyPoints: [
      'Public liability policies from $1 million for low-risk community activities',
      'Combined small charity packages covering liability, property, and D&O in a single policy',
      'Affordable trustee and officers cover protecting volunteer committee members',
      'Scalable cover that grows with your organisation as income and activities expand',
      'Tier 4 charities (under $140k expenses) qualify for simplified application processes with some insurers',
      'Annual review service to ensure cover keeps pace with organisational growth',
    ],
    whyUs:
      'charityinsurance.co.nz helps small and micro charities access the same quality of specialist broker advice that large charities take for granted. Our brokers understand that small organisations need straightforward, affordable policies — not complex commercial programmes — and they know which insurers offer the best small-charity products. Get a Quote; the process is simple and the premium may surprise you.',
    relatedOrgs: [
      'registered-charities',
      'community-groups-trusts',
      'animal-welfare',
    ],
    coverageAngle:
      'Combined liability and management packages are the most cost-effective starting point for small charities. Rather than purchasing separate public liability, employers\' liability, and D&O policies, a combined package from a specialist not-for-profit insurer typically provides all three covers under a single policy document at a significantly lower aggregate premium than buying each cover individually. For Tier 4 charities with straightforward activities and small volunteer committees, these packages are designed for simplicity — short application forms, minimal underwriting information requirements, and annual flat premiums that are easy to budget for.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-governance-insurance',
    metaTitle: 'Charity Governance Insurance | D&O Protection',
    metaDesc:
      'Governance insurance for charity boards and officers. Charities Amendment Act 2023 expanded officer duties. Protect your trustees. Get a Quote.',
    h1: 'Charity Governance Insurance',
    intro:
      'Governance insurance — typically structured as a Directors and Officers (D&O) or Trustees and Officers (T&O) policy — has become an increasingly urgent conversation for charity boards following the Charities Amendment Act 2023, which expanded the definition of "officer" and strengthened the obligations of those who govern registered charities. With a mandatory governance review cycle set against an October 2026 milestone for many organisations, boards that have not yet assessed their personal liability exposure are running out of time to do so proactively.',
    heroImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2',
    keyPoints: [
      'D&O and T&O cover for trustees, officers, and governance committee members',
      'Expanded coverage aligned with the Charities Amendment Act 2023\'s broader officer definition',
      'Employment practices liability for charities with paid staff reporting to the board',
      'Regulatory investigation defence costs for Charities Services or Commerce Commission inquiries',
      'Run-off cover for outgoing trustees who may face retrospective claims after leaving the board',
      'Crisis communications cover helping boards manage reputational exposure during governance disputes',
    ],
    whyUs:
      'charityinsurance.co.nz connects charity boards with Registered Financial Service Providers who have placed governance cover for charities operating under the Charities Act and the Incorporated Societies Act. Our brokers will review your board structure, identify which individuals fall within the expanded officer definition under the 2023 Act, and recommend a T&O policy that covers all of them — not just the named trustees on the certificate. Get a Quote before your next board meeting.',
    relatedOrgs: [
      'registered-charities',
      'foundations-trusts',
      'disability-support',
      'hospices-health-charities',
    ],
    coverageAngle:
      'Regulatory investigation defence cover is the governance insurance feature most relevant to the post-Charities Amendment Act 2023 environment. Charities Services has strengthened its powers to investigate governance conduct, and a formal investigation — even one that results in no adverse finding — can consume substantial legal resources over months or years. A T&O policy with investigation defence cover pays the reasonable legal costs of responding to a Charities Services inquiry from the date it is notified, without requiring the board to wait for a formal claim to be issued. For boards facing the October 2026 governance review deadline, having this protection in place before that milestone is straightforward risk management.',
    cta: 'Get a Quote',
  },
  {
    slug: 'volunteer-accident-insurance',
    metaTitle: 'Volunteer Accident Insurance | Get a Quote',
    metaDesc:
      'Volunteer personal accident cover for charities, clubs and community groups. Bridges the gap ACC leaves for unpaid volunteers. Get a Quote.',
    h1: 'Volunteer Personal Accident Insurance',
    intro:
      'Volunteers are the operating capacity of most community organisations, and the assumption that ACC will look after them if something goes wrong is only partly true. ACC covers treatment costs, but weekly compensation is calculated on earnings \u2014 which means an unpaid volunteer injured while working for your organisation may receive little or nothing to replace lost income. Volunteer Personal Accident insurance is the cover that closes that gap, and it is one of the most affordable policies a community organisation can carry.',
    heroImage: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=1920&q=80',
    keyPoints: [
      'Weekly benefit payments for volunteers unable to work following an injury sustained on your activities',
      'Capital benefits for permanent disablement, loss of limb or sight, and accidental death',
      'Cover for volunteers of all ages, including retired members who receive no ACC earnings-related compensation',
      'Top-up benefits for treatment costs, ambulance transport, and rehabilitation expenses not fully met by ACC',
      'Blanket cover on a named-activity basis \u2014 no need to schedule individual volunteers by name',
      'Cover extends to travel directly to and from sanctioned organisational activities',
    ],
    whyUs:
      'charityinsurance.co.nz connects community organisations with Registered Financial Service Providers who place volunteer accident cover every week and know how the ACC interaction actually works in practice. Our brokers will assess your volunteer numbers, the activities they undertake, and the age profile of your team, then structure a policy with benefit levels that mean something rather than a token schedule. Get a Quote and a specialist will be in touch within one business day.',
    relatedOrgs: [
      'registered-charities',
      'sports-clubs',
      'emergency-rescue-organisations',
    ],
    coverageAngle:
      'The exposure that most often surprises boards is the retired or non-earning volunteer. ACC weekly compensation replaces a percentage of pre-injury earnings, so a superannuitant, a student, or a full-time parent who is injured while volunteering receives treatment cover but no meaningful income replacement \u2014 and that same group frequently makes up the most active and longest-serving part of a volunteer base. A Volunteer Personal Accident policy pays a stated weekly benefit regardless of earnings, along with lump sum capital benefits for permanent injury, which is the difference between an organisation that can look a family in the eye after a serious accident and one that cannot. For organisations running physical activity \u2014 building maintenance, conservation planting, event set-down, coastal or search operations \u2014 this cover should sit alongside public liability rather than behind it.',
    cta: 'Get a Quote',
  },
  {
    slug: 'charity-cyber-insurance',
    metaTitle: 'Charity Cyber Insurance | Get a Quote',
    metaDesc:
      'Cyber liability cover for charities, trusts and community groups. Privacy Act breach response, ransomware, and funds transfer fraud. Get a Quote.',
    h1: 'Cyber Insurance for Charities and Community Organisations',
    intro:
      'Community organisations hold exactly the kind of data attackers want — supporter records, payment details, and case notes about people who are often vulnerable — usually on cloud platforms administered by whoever in the team is most comfortable with technology. The National Cyber Security Centre responded to 1,129 incident reports between April and June 2026, with 92 of those serious enough to require specialist technical support. Cyber liability cover funds the investigation, notification, and recovery work that follows a breach, none of which a volunteer board can absorb from reserves.',
    heroImage: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1920&q=80',
    keyPoints: [
      'Incident response and forensic investigation costs from the first hour of a suspected breach',
      'Privacy Act 2020 notification costs, including legal advice on whether a breach is notifiable',
      'Regulatory defence costs for an Office of the Privacy Commissioner investigation',
      'System restoration, data recovery, and the cost of rebuilding compromised donor or client databases',
      'Cyber extortion and ransomware cover, including access to specialist negotiators',
      'Third-party liability where beneficiaries, donors, or funders bring a claim following a data breach',
    ],
    whyUs:
      'charityinsurance.co.nz connects community organisations with Registered Financial Service Providers who place cyber cover for the not-for-profit sector and understand how it needs to sit alongside crime, fidelity, and trustee liability policies rather than duplicate them. Our brokers will look at what data you actually hold, how donations are collected, and who has administrative access, then structure cover around the exposures that follow. Get a Quote and a specialist will be in touch within one business day.',
    relatedOrgs: [
      'registered-charities',
      'social-services',
      'hospices-health-charities',
    ],
    coverageAngle:
      'The exposure boards consistently underestimate is the cost of finding out what happened. When credentials are harvested through a phishing email, the organisation cannot notify anyone until it establishes which records were accessed, and that forensic work runs into tens of thousands of dollars before a single letter is sent. Two adjacent gaps matter just as much. A cyber policy funds breach response but generally does not reimburse money stolen from a bank account, which is crime or fidelity territory; and trustee liability cover responds to claims against individual board members but restores neither the funds nor the systems. Organisations collecting donations through QR codes carry a further practical risk, since fraudulent codes overlaid on legitimate ones at events are simple to deploy and are typically discovered only when takings fail to match attendance.',
    cta: 'Get a Quote',
  },
  {
    slug: 'community-trust-insurance',
    metaTitle: 'Community Trust Insurance | Get a Quote',
    metaDesc:
      'Insurance for community trusts running contracted services, property and grant-funded programmes. Trustee liability, public liability and more. Get a Quote.',
    h1: 'Community Trust Insurance',
    intro:
      'Community trusts sit in an awkward gap in the insurance market. They are often larger and more complex than a volunteer group, running contracted services, employing staff, holding property and administering restricted grant funds — but they are not commercial businesses, and commercial policy wordings rarely reflect how they actually operate. The result is a programme assembled from mismatched parts, usually discovered at claim time.',
    heroImage: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1920&q=80',
    keyPoints: [
      'Trustee liability cover for board decisions on contracts, property, employment and restricted funds',
      'Public liability across every activity the trust runs, including services delivered in clients\' homes',
      'Employment practices liability — the cover that responds when a restructure follows a lost contract',
      'Fidelity and crime cover sized to the restricted grant funds the trust actually holds',
      'Property, contents and business interruption for owned or leased premises and community facilities',
      'Run-off cover for claims-made policies when a contracted service ends or transfers to another provider',
    ],
    whyUs:
      'charityinsurance.co.nz connects community trusts with Registered Financial Service Providers who place cover for multi-activity not-for-profits every week. Our brokers will map what the trust actually does — contracted services, property, grant programmes, employed staff, volunteers — against the policies currently in place, and tell you where the seams are. Get a Quote and a specialist will be in touch within one business day.',
    relatedOrgs: [
      'community-groups-trusts',
      'social-services',
      'foundations-trusts',
    ],
    coverageAngle:
      'The exposure that catches community trusts hardest is change. A trust that wins or loses a government contract alters its headcount, its fleet, its premises and its liability profile in a single funding round, and the insurance programme almost never keeps pace. Two technical points do most of the damage. Professional indemnity and trustee liability are claims-made policies, so cancelling them when a service ends leaves years of past work uninsured unless run-off cover is arranged before the policy lapses. And employment practices cover — usually an extension with a sub-limit well below the main policy limit — is what funds the defence of personal grievance claims arising from a restructure, but only if it was in place before the restructure was known about. Alongside that sits the restricted-funds question: trusts holding grant money for specified purposes carry both a repayment exposure to funders and a fidelity exposure where segregation of duties is thin, and those are two different problems needing two different answers.',
    cta: 'Get a Quote',
  },
  {
    slug: "conservation-group-insurance",
    metaTitle: "Conservation Group Insurance | Get a Quote",
    metaDesc: "Insurance for conservation trusts, restoration groups and predator control projects. Public liability, volunteer accident and trustee cover. Get a Quote.",
    h1: "Insurance for Conservation and Environmental Groups",
    intro: "Conservation groups do some of the most physical work in the community sector. Volunteers plant steep riverbanks, service trap lines in the bush, clear weeds with brushcutters and chainsaws, and work from boats and quad bikes, often a long way from help. Many of these groups began as a handful of neighbours and grew into trusts that employ coordinators, hold land and manage funded projects, while their insurance stayed where it started.",
    heroImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80",
    keyPoints: [
      "Public liability for working bees, planting days, guided walks and public access to land the group owns or manages",
      "Volunteer personal accident cover for injuries in remote terrain, including volunteers who are retired or not in paid work",
      "Trustee liability for board decisions on land, funding agreements, employment and health and safety oversight",
      "Statutory liability for regulatory investigations, noting that fines under the Health and Safety at Work Act cannot lawfully be insured",
      "Property and equipment cover for traps, tools, boats, nursery stock, huts, fences and boardwalks",
      "Motor cover that reflects off-road and quad bike use, declared accurately to the insurer",
    ],
    whyUs: "charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including groups whose work happens outdoors and on other people's land. A specialist will look at what your volunteers actually do, which agreements require you to hold cover, and where the gaps are between your policies. Get a Quote and a specialist will be in touch within one business day.",
    relatedOrgs: [
      "environmental-conservation",
      "community-groups-trusts",
      "animal-welfare",
    ],
    coverageAngle: "The exposure that most often catches conservation groups is the gap between how they started and what they have become. A group with no employees is a volunteer association and has no duties under the Health and Safety at Work Act 2015, although it can still be sued under the common law. Once it employs a coordinator, even part time, it takes on the Act's duties, and volunteers who work regularly as an integral part of its operations become volunteer workers. Changes to the Act taking effect on 1 April 2027 will focus small organisations on critical risks, the hazards likely to cause death or serious harm, which in conservation work typically means chainsaws, vehicles and quad bikes, water and steep ground. The same changes remove landowners' health and safety duties to people using their land purely for recreation, but not where the recreation is connected to the landowner's own work. Land-owning trusts should therefore keep public liability in place for visitors rather than assume the reform removes the risk. Alongside that sits volunteer accident cover, because ACC weekly compensation depends on earnings and many of the most committed conservation volunteers are retired.",
    cta: "Get a Quote",
  },
  {
    slug: "youth-organisation-insurance",
    metaTitle: "Youth Organisation Insurance | Get a Quote",
    metaDesc: "Insurance for youth groups, clubs and mentoring programmes. Public liability, abuse and molestation, volunteer accident and trustee cover. Get a Quote.",
    h1: "Insurance for Youth Organisations and Youth Groups",
    intro: "Youth organisations carry a duty of care that most adult community groups never face. Leaders take young people on camps, tramps and trips, run activities with real physical risk, transport them in private vehicles and hold personal information about them and their whānau. Most of this is done by volunteers, and the insurance programme often dates from when the group was a fraction of its current size.",
    heroImage: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1920&q=80",
    keyPoints: [
      "Public liability for meetings, camps, outdoor activities, trips and events, with any adventure activities declared to the insurer",
      "Abuse and molestation cover, which many liability policies exclude or sub-limit unless it is specifically included",
      "Volunteer personal accident cover for leaders, including those who are students or retired",
      "Trustee and committee liability for decisions on safeguarding, vetting, complaints and employment",
      "Cyber and privacy cover for the personal information held about young people and their families",
      "Property and equipment cover for halls, camp gear, boats and specialist equipment",
    ],
    whyUs: "charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including youth groups, clubs and mentoring programmes. A specialist will look at what your group actually does, how leaders are vetted and supervised, and where your current policies stop. Get a Quote and a specialist will be in touch within one business day.",
    relatedOrgs: [
      "youth-organisations",
      "sports-clubs",
      "community-groups-trusts",
    ],
    coverageAngle: "The exposure youth organisations most often misjudge is abuse and molestation. Many public liability policies exclude it outright or cap it at a low sub-limit, and the claims that arise can surface many years after the events concerned, which makes the policy wording at the time of the incident important long after it has been replaced. Safeguarding practice and insurance are linked: insurers ask how leaders are vetted, supervised and trained, and the answers shape both the cover offered and its terms. Groups funded by government agencies to work with children should note that the Children's Act 2014 requires safety checks for paid workers in government-funded organisations, renewed every three years; Oranga Tamariki's guidance states that most unpaid volunteers fall outside that requirement, so the group's own vetting policy decides how volunteers are checked. Adventure activities on camps, such as climbing, kayaking or river crossings, should be declared to the insurer, and volunteer accident cover matters because ACC weekly compensation is only paid to people who were earning when injured, which excludes many student and retired leaders.",
    cta: "Get a Quote",
  },
  {
    slug: "animal-welfare-insurance",
    metaTitle: "Animal Welfare Charity Insurance | Get a Quote",
    metaDesc: "Insurance for animal rescues, shelters and welfare charities. Public liability, volunteer accident, trustee and property cover. Get a Quote.",
    h1: "Insurance for Animal Welfare Charities and Rescues",
    intro: "Animal welfare charities carry risks that few other community organisations share. Volunteers handle frightened or injured animals, foster carers look after rescues in their own homes, adoption days bring the public into contact with dogs and cats whose history is not fully known, and shelters hold vehicles, kennels, veterinary equipment and personal information about adopters. Many rescues started as a few people with spare rooms and grew into trusts with premises, staff and funding agreements, while their insurance stayed much as it was.",
    heroImage: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1920&q=80",
    keyPoints: [
      "Public liability for adoption days, fundraising events, shelter visits and animals in the charity's care, including in foster homes",
      "Volunteer personal accident cover for bites, scratches and handling injuries, including volunteers who are retired or not in paid work",
      "Trustee liability for board decisions on animal care policies, funding agreements, employment and health and safety oversight",
      "Statutory liability for regulatory investigations, with the wording checked for which Acts it responds to",
      "Property and equipment cover for shelters, kennels, catteries, veterinary equipment, traps and transport crates",
      "Motor cover for animal transport, with the use declared accurately to the insurer",
    ],
    whyUs: "charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including rescues, shelters and foster networks. A specialist will look at how your animals are cared for, who handles them, where they are housed and what your funding agreements require, and where the gaps are between your policies. Get a Quote and a specialist will be in touch within one business day.",
    relatedOrgs: [
      "animal-welfare",
      "registered-charities",
      "community-groups-trusts",
    ],
    coverageAngle: "The exposure that most often catches animal welfare charities is the foster home. A rescue dog that bites a visitor or a neighbour while in foster care can lead to a claim against the foster carer, the charity or both, and a foster carer's own home and contents policy may not respond to an animal they do not own. Check whether the charity's public liability policy extends to animals in its care wherever they are housed, and set out in the foster agreement who is responsible for what. The legal backdrop matters too. MPI's animal welfare overview describes the Animal Welfare Act 1999 as placing \"a duty of care on people in charge of animals to meet their animal's needs\", so the charity's care standards, and the board's oversight of them, are part of its governance risk. Health and safety law also applies once the charity employs anyone: under the Health and Safety at Work Act 2015, volunteers who work regularly as an integral part of its operations are volunteer workers, and animal handling, transport and cleaning chemicals are typical risks to manage. Volunteer accident cover matters because ACC weekly compensation is only paid to people who were employees or self-employed when injured, which excludes many of the retired volunteers rescues rely on.",
    cta: "Get a Quote",
  },
  {
    slug: "arts-culture-insurance",
    metaTitle: "Arts and Culture Organisation Insurance | Get a Quote",
    metaDesc: "Insurance for theatre companies, galleries, festivals and arts trusts. Collections, public liability, trustee, event and volunteer cover. Get a Quote.",
    h1: "Insurance for Arts and Culture Organisations",
    intro: "Theatre companies, galleries, orchestras, kapa haka groups, festivals and community arts trusts share a set of risks that ordinary business insurance handles poorly. They look after artworks, instruments, costumes and sets that are hard or impossible to replace, put audiences and volunteers in the same room as stage machinery and lighting rigs, tour equipment between venues, and commit money to productions months before the first ticket is sold. Many started small and grew into trusts with staff, premises and funding agreements while their insurance stayed much as it was.",
    heroImage: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1920&q=80",
    keyPoints: [
      "Collections and fine art cover on an agreed-value basis, including works on loan to or from the organisation",
      "Public liability for performances, exhibitions, workshops, festivals and audiences at hired venues",
      "Equipment, instruments, costumes and sets covered on premises, in storage and in transit between venues",
      "Event cancellation for productions and festivals with significant upfront costs",
      "Trustee and management liability for board decisions on programming, leases, funding agreements and employment",
      "Volunteer personal accident cover for front-of-house, backstage and festival volunteers",
    ],
    whyUs: "charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including arts trusts, performing companies, galleries and festivals. A specialist will look at what you own, what you borrow, where you perform or exhibit and what your funders and venues require, and where the gaps are between your policies. Get a Quote and a specialist will be in touch within one business day.",
    relatedOrgs: [
      "arts-culture",
      "cultural-heritage-organisations",
      "registered-charities",
    ],
    coverageAngle: "The exposure arts organisations most often misjudge is value. A building and contents policy written on a replacement-cost basis does not suit an artwork, a historic instrument or a set of handmade costumes, so collections are usually insured on an agreed-value basis with values reviewed regularly, and loan agreements often set out who must insure a work while it is away from its owner. Check that cover follows equipment and works in transit and at other venues, not just at your own premises. People are the other main exposure. WorkSafe's guidance on volunteers explains that volunteer workers are classed as workers, while casual volunteers are classed as other persons at a workplace, alongside visitors and customers, and organisations covered by the Health and Safety at Work Act 2015 must eliminate or minimise the risks to both, which for a performing company means rigging, lighting, stage machinery and get-ins. Volunteer accident cover matters because ACC weekly compensation is paid at up to 80% of earnings, which leaves little for retired or student volunteers who were not earning when injured. Rides or amusement devices at a festival bring their own requirements: WorkSafe advises organisers to use only operators who can demonstrate that the device is registered.",
    cta: "Get a Quote",
  },
  {
    slug: "social-service-insurance",
    metaTitle: "Social Service Provider Insurance | Get a Quote",
    metaDesc: "Insurance for social service providers, foodbanks, counselling and family support charities. Liability, trustee, cyber and volunteer cover. Get a Quote.",
    h1: "Insurance for Social Service Providers",
    intro: "Family support services, foodbanks, budgeting services, counselling agencies, youth workers and community housing providers work closely with people at difficult points in their lives. That work brings risks that a general business policy rarely handles well: advice and support that can be questioned later, home visits and outreach, staff and volunteers working alone, sensitive personal information, and government contracts that set out insurance and safety requirements of their own. Many providers have grown from a small volunteer group into an organisation with paid staff, several programmes and funding agreements, while their insurance stayed much as it was.",
    heroImage: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1920&q=80",
    keyPoints: [
      "Professional indemnity for counselling, social work, budgeting, advocacy and other support services, whether or not a fee is charged",
      "Public liability for premises, programmes, foodbank distribution, outreach and community events",
      "Trustee and management liability for board decisions on contracts, employment, funding and health and safety",
      "Cyber and privacy cover for client records, case notes and the systems that hold them",
      "Employment practices liability for paid staff and the disputes that can follow restructures or contract changes",
      "Volunteer personal accident cover for drivers, foodbank packers, mentors and event helpers",
    ],
    whyUs: "charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including social service providers, foodbanks and community support agencies. A specialist will look at the services you deliver, where and how you deliver them, what your funders and contracts require, and where the gaps are between your policies. Get a Quote and a specialist will be in touch within one business day.",
    relatedOrgs: [
      "social-services",
      "registered-charities",
      "community-groups-trusts",
    ],
    coverageAngle: "The exposure social service providers most often underestimate is the service itself. Counselling, social work, budgeting and advocacy can all lead to a claim that advice or support was wrong or negligent, and a public liability policy is not designed for that, so professional indemnity matters even when services are free. Check that the policy describes your services accurately and covers both staff and volunteers who deliver them. People rules add to the picture. The Social Workers Registration Board states that since mandatory registration took effect on 27 February 2021, anyone who calls themselves, is known as or is held out to be a social worker must be registered. Oranga Tamariki explains that organisations receiving government funding to provide regulated services to children must safety check the people they pay to work with children, including a police vet, identity check, interview, referee checks and a risk assessment, and update those checks every 3 years. Health and safety duties cover home visits and lone working: WorkSafe's guidance on volunteers explains that volunteer workers are classed as workers and casual volunteers as other persons at a workplace, and organisations covered by the Health and Safety at Work Act 2015 must eliminate or minimise risks to both. Client records are the other main exposure. The Office of the Privacy Commissioner says a breach that has caused or might cause serious harm must be notified as soon as practicable, ideally within 72 hours. Volunteer accident cover matters because ACC weekly compensation is paid at up to 80% of earnings, which leaves little for volunteers who were not earning when injured.",
    cta: "Get a Quote",
  },
  {
    slug: "early-childhood-education-insurance",
    metaTitle: "Playcentre & Kindergarten Insurance | Get a Quote",
    metaDesc: "Insurance for playcentres, community kindergartens, kōhanga reo and ECE trusts. Liability, trustee, property, cyber and volunteer cover. Get a Quote.",
    h1: "Insurance for Playcentres, Kindergartens and ECE Trusts",
    intro: "Playcentres, community kindergartens, kōhanga reo, puna reo and community-owned education and care centres look after very young children every day, often with a parent committee or charitable trust board in charge. That combination brings risks that a standard business policy is not built for: children in care for long sessions, parents helping on the floor and at working bees, licensing obligations that a volunteer board must oversee, employment of qualified teachers, and buildings and play areas that are expensive to rebuild. Many services have also grown over the years while their insurance stayed much as it was when the centre opened.",
    heroImage: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1920&q=80",
    keyPoints: [
      "Public liability for sessions, excursions, working bees, fundraising events and visitors to the centre",
      "Trustee and committee liability for licensing, employment, safety and funding decisions made by parent boards",
      "Property, contents and play equipment cover based on current rebuild and replacement cost",
      "Employment practices liability for teachers and support staff, including disputes after restructures",
      "Cyber and privacy cover for enrolment records, health details, custody information and learning stories",
      "Volunteer personal accident cover for parents and whānau who help on sessions, working bees and trips",
    ],
    whyUs: "charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including community early learning services. A specialist will look at how your service is governed, who works with the children, what your premises and lease require, and where the gaps sit between your policies. Get a Quote and a specialist will be in touch within one business day.",
    relatedOrgs: [
      "early-childhood-education",
      "community-groups-trusts",
      "registered-charities",
    ],
    coverageAngle: "The exposure community early learning services most often misjudge is governance. Parent committees and trust boards are responsible for meeting the licensing rules, and the Ministry of Education's guidance on laws and regulations for early learning services explains that services must follow the Education and Training Act 2020, the Education (Early Childhood Services) Regulations 2008 and the licensing criteria. The regulations set minimum standards, including adult-to-child ratios, staff qualifications and maximum numbers of children, and the licensing criteria are used to assess compliance with most of them. The Ministry's guidance on early childhood education and care centres states that all centre-based services, including playcentres, kōhanga reo and kindergartens, must be licensed and comply with those regulations to operate. Decisions about staffing, enrolments and premises can therefore be questioned later, and trustee liability cover is designed for claims about governance decisions. People checks are the second area. Oranga Tamariki's safety checking guidance lists early childhood services among the roles covered by the Children's Act 2014: organisations receiving government money to provide regulated services must safety check the people they pay to work with tamariki, including a police vet, identity check, interview, referee checks and a risk assessment, updated every 3 years. Parent helpers who are not in training fall outside that requirement, so the service's own policy decides how they are vetted, and insurers will ask about it. Check whether your liability policy excludes or limits abuse allegations, since those claims can arise years later. Finally, make sure the sum insured reflects the real cost of rebuilding a purpose-designed centre, including outdoor play areas, fencing and shade structures, and read your lease or occupancy agreement for any insurance it requires you to hold.",
    cta: "Get a Quote",
  },
];
