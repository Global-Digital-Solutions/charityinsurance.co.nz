export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'trustee-liability-charity-nz',
    title: "Are Your Trustees Personally Liable? What Every Charity Board Should Know",
    excerpt: "Charitable status is not a legal shield. The duties board members carry, what changed for incorporated societies, and how trustee liability cover responds to claims against individuals.",
    date: '2026-12-01',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Ask most charity trustees whether they could personally be caught up in a claim against their organisation, and many will say that being a charity rules it out. It does not. Charitable status brings tax benefits and public credibility, but it is not a shield for the individuals who govern the organisation. The people on the board carry duties, and claims about how those duties were carried out can be made against them.</p>

<h2>Charitable Status Is Not a Shield</h2>
<p>Registration with Charities Services is about the organisation's purposes and reporting. It does not change the legal duties of the people who run it. Depending on the organisation's structure, those duties come from the Charities Act 2005, the Trusts Act 2019, the Incorporated Societies Act 2022 or the organisation's own rules, and they sit alongside obligations in areas such as employment, health and safety and privacy that apply to any employer or organisation.</p>

<p>Claims that can reach board members include allegations about:</p>
<ul>
<li>governance decisions that led to financial loss;</li>
<li>how employment matters such as restructures, dismissals or complaints were handled at board level;</li>
<li>failures in health and safety oversight;</li>
<li>how personal information was protected and how a breach was handled;</li>
<li>compliance failures that draw a regulator's attention;</li>
<li>decisions about funds, grants and assets that a funder, member or beneficiary disputes.</li>
</ul>

<h2>Officer Duties Under the Incorporated Societies Act 2022</h2>
<p>For incorporated societies, the duties are now set out in statute. The Companies Office's guide to <a href="https://is-register.companiesoffice.govt.nz/help-centre/running-your-incorporated-society/committees-and-officers/" target="_blank" rel="noopener noreferrer">committees and officers</a> explains that every society must have a committee of at least 3 people, that each committee member is an officer, and that others can also be officers if they hold a position that allows them to exercise significant influence over the management or administration of the society. It lists six officer duties, set out in sections 54 to 61 of the Act. An officer must:</p>
<ul>
<li>act in good faith and in the best interests of the society;</li>
<li>exercise powers for proper purposes only;</li>
<li>comply with the Act and the society's constitution;</li>
<li>exercise reasonable care and diligence;</li>
<li>not create a substantial risk of serious loss to creditors;</li>
<li>not incur an obligation the officer does not reasonably believe the society can perform.</li>
</ul>
<p>The same guide explains that officers must consent and certify in writing that they are not disqualified, and that the grounds for disqualification include being disqualified from being an officer of a charitable entity.</p>

<p>The deadline to move across to the new Act has passed. The Companies Office's page on <a href="https://is-register.companiesoffice.govt.nz/help-centre/getting-started/how-recent-law-changes-affect-incorporated-societies/" target="_blank" rel="noopener noreferrer">how recent law changes affect incorporated societies</a> states that the 2022 Act came into force on 5 October 2023 and that any society that did not reregister by 5 April 2026 has been removed from the register. A removed society ceases to legally exist, and the Companies Office warns that when a society loses its separate legal identity, members could be held personally liable for the society's debts, financial obligations or leases. Removed societies can apply to be restored before 6 April 2032. If your organisation was removed, this is the most urgent liability issue on the board's agenda, and our article on <a href="/blog/incorporated-societies-re-registration-what-happened/">what happened at re-registration</a> covers the next steps.</p>

<h2>What Trustee Liability Insurance Does</h2>
<p>Trustee liability insurance, also called management liability or directors and officers (D&amp;O) insurance, is designed to protect the individuals who govern an organisation, and often the organisation itself, against claims about how they carried out their roles. Depending on the wording, it can cover:</p>
<ul>
<li>legal defence costs, which can be significant even when a claim fails;</li>
<li>damages or settlements the insured person is legally liable to pay;</li>
<li>costs of responding to a regulator's investigation or inquiry.</li>
</ul>
<p>Policies differ in what they exclude, how they define a claim, who counts as an insured person, and whether they respond to employment, health and safety or privacy matters or leave those to separate covers. Ask specifically how the policy treats fines and penalties as opposed to defence costs. Read the definitions and exclusions, not just the policy summary.</p>

<h2>How Claims Can Arise</h2>
<p>A restructure leads to a personal grievance against the organisation, and an affected employee also complains about how the board handled it. A trust receives a large grant, some of it is spent outside the grant conditions, and the funder seeks repayment and questions the board's oversight. A volunteer is injured at an event, and the regulator investigates whether the organisation and its officers met their health and safety duties. In each case the board needs legal advice quickly, and trustee liability cover is designed to respond to the cost of that advice and any resulting claim, subject to its terms. Our articles on <a href="/blog/expanded-officer-definition-trustee-liability/">who counts as an officer</a> and <a href="/blog/health-and-safety-law-changes-volunteer-groups/">health and safety duties for volunteer groups</a> go into more detail.</p>

<h2>What to Do Next</h2>
<p>Check whether your organisation holds trustee or management liability cover, who it insures, and when it was last reviewed against how the organisation operates now. If you are an incorporated society, confirm your registration status on the register. Then talk to a specialist about the gaps.</p>

<p>charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including trustee and management liability for charity boards. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Companies Office, Committees and officers, and How recent law changes affect incorporated societies. Checked 1 December 2026.</em></p>
`,
  },
  {
    slug: 'volunteer-insurance-nz-what-acc-doesnt-cover',
    title: "What ACC Doesn't Cover for Your Volunteers",
    excerpt: "ACC covers treatment for injured volunteers, but weekly compensation depends on earnings, mental injury cover is narrow, and overseas treatment costs are excluded. Here is where volunteer accident cover fits.",
    date: "2026-10-10",
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Volunteer Management',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>ACC is a no-fault scheme that covers most accidental injuries, including injuries to people who are volunteering. That is a strong foundation, but it was designed around earners, and many of the people who keep charities running are not earning. The gaps matter most to exactly the volunteers organisations rely on most.</p>

<h2>What ACC Does Cover for Volunteers</h2>
<p>A volunteer injured in an accident while helping your organisation can claim ACC in the same way as anyone else for treatment and rehabilitation. The limits appear when the injury stops someone from working, causes harm that is not physical, or happens overseas.</p>

<h2>The Gaps That Catch Organisations Out</h2>

<h3>Weekly Compensation</h3>
<p>According to <a href="https://www.acc.co.nz/im-injured/financial-support/weekly-compensation" target="_blank" rel="noopener noreferrer">ACC's weekly compensation page</a>, to receive weekly compensation a person needs to be an employee, self-employed or a shareholder-employee, and ACC pays up to 80% of their income. A volunteer who also has a paid job may therefore receive weekly compensation based on that income. A retired volunteer, a student, or a parent at home full time generally has no income for ACC to replace, so they receive treatment support but no weekly payments. For many charities that describes the most active part of the volunteer base.</p>

<h3>Mental Injury</h3>
<p>ACC's cover for mental injury is narrower than its cover for physical injury. Its <a href="https://www.acc.co.nz/assets/Policy-and-Procedure-documents/Work-related-mental-injury-policy.pdf" target="_blank" rel="noopener noreferrer">work-related mental injury policy</a> requires the injury to have been caused by a single, sudden event that occurred in the person's employment, and the policy does not address volunteers. A volunteer who experiences psychological harm after attending a traumatic event, without any physical injury, should not assume ACC will respond. That matters for organisations whose volunteers work in rescue, crisis support or disaster response.</p>

<h3>Volunteering Overseas</h3>
<p>ACC's page for <a href="https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-new-zealander-injured-overseas" target="_blank" rel="noopener noreferrer">residents injured overseas</a> says it can cover an injury that happens overseas for people ordinarily resident here, generally on trips of less than six months. It does not pay overseas treatment costs, emergency travel or disrupted travel plans, and ACC itself says travellers still need travel insurance. Charities sending volunteers offshore should arrange travel and personal accident cover for each trip.</p>

<h3>Serious and Permanent Injury</h3>
<p>Where an injury is serious or fatal, ACC's support depends on the person's circumstances, including whether they were earning. Personal accident policies instead pay benefits set out in the policy schedule, such as lump sums for death or permanent disablement, which do not depend on the volunteer's income.</p>

<h2>What Volunteer Personal Accident Insurance Provides</h2>
<p>Policy benefits vary, but cover commonly includes:</p>
<ul>
<li>a weekly benefit at a level chosen by the organisation, payable regardless of the volunteer's earnings</li>
<li>lump sum benefits for death or permanent disablement</li>
<li>contributions towards some costs that ACC does not meet</li>
<li>in some policies, cover for volunteering activities overseas</li>
</ul>
<p>Age limits, waiting periods and the definition of who counts as a volunteer differ between wordings, so read the schedule before relying on it.</p>

<h2>Who Should Consider It</h2>
<p>Any organisation that relies on volunteers should consider this cover, particularly where volunteers do physical work, work in remote places, or are largely retired or not in paid employment. That includes registered charities, community groups, sports clubs, churches, conservation groups and social service providers.</p>

<h2>Where This Sits in 2026</h2>
<p>Officer duties under the Incorporated Societies Act 2022 are now explicit, so a committee that knowingly leaves its volunteers unprotected is making a governance decision rather than an oversight. Registered charities have also just been through the first round of governance reviews required by the Charities Act 2005, which is a natural point to check whether volunteer protection has ever been formally considered. And changes to the Health and Safety at Work Act take effect on 1 April 2027, which we cover in <a href="/blog/health-and-safety-law-changes-volunteer-groups/">what volunteer groups need to know about the health and safety changes</a>.</p>
<p>If your organisation has never priced this cover, Get a Quote and a specialist will be in touch within one business day. For more on benefit structures and how blanket cover works, see our <a href="/charity-insurance/volunteer-accident-insurance/">volunteer accident insurance</a> page.</p>

<p><em>Sources: ACC, Weekly compensation; ACC, If you're a New Zealander injured overseas; ACC, Work-related mental injury policy. Checked 10 October 2026.</em></p>
`,
  },
  {
    slug: 'incorporated-societies-act-2022-insurance-implications',
    title: 'The Incorporated Societies Act 2022: What It Means for Your Insurance',
    excerpt: 'The Incorporated Societies Act 2022 introduced the most significant reform to NZ\'s community organisation law in over a century. Here\'s what changed, and why it affects your insurance programme.',
    date: '2026-04-08',
    author: 'The CharityInsurance Crew',
    readTime: '8 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>The Incorporated Societies Act 2022 replaced legislation that had been in place since 1908 — literally over a century without meaningful reform. The new Act came into full effect in 2023 and introduced significant changes for the approximately 24,000 incorporated societies in New Zealand, many of which are registered charities, sports clubs, community organisations, and professional associations.</p>

<h2>Key Changes Under the New Act</h2>

<h3>Explicit Officer Duties</h3>
<p>The 2022 Act introduced — for the first time — explicit duties for officers of incorporated societies. Officers (which includes committee members, not just paid executives) now have legal duties to:</p>
<ul>
<li>Act in good faith and in the best interests of the society</li>
<li>Exercise care, diligence, and skill</li>
<li>Not act or agree to act in a manner that creates a substantial risk of serious loss to creditors</li>
<li>Not incur obligations the society cannot perform</li>
</ul>
<p>The key word is "legal". These are now enforceable obligations — not just best-practice guidelines.</p>

<h3>Personal Liability for Breaches</h3>
<p>Officers can be held personally liable for losses arising from breach of their duties. The Act provides for civil remedies and, in some cases, criminal liability for serious breaches. This is materially different from the 1908 Act which provided much weaker personal liability provisions.</p>

<h3>Re-registration Requirements</h3>
<p>All incorporated societies were required to re-register under the new Act by April 2026. Those that didn\'t re-register ceased to be incorporated. Re-registration required updating constitutions to meet new requirements — including provision for officer duties and conflicts of interest.</p>

<h3>Financial Reporting Requirements</h3>
<p>Enhanced financial reporting requirements now apply based on the society\'s revenue level, bringing more transparency — but also more compliance risk for societies that fail to meet these standards.</p>

<h2>The Insurance Implication</h2>
<p>The introduction of explicit, enforceable officer duties combined with personal liability provisions makes Association Liability or D&O insurance significantly more important for incorporated societies than it was under the 1908 Act.</p>

<p>Previously, the personal liability risk for committee members was largely theoretical. Under the 2022 Act, it is expressly contemplated by the legislation. Any incorporated society — whether a sports club, community trust, hobby association, or professional body — should now treat D&O/Association Liability insurance as an essential, not optional, cover.</p>

<h2>What Association Liability Insurance Covers for IS Members</h2>
<ul>
<li>Legal defence costs arising from claims against officers in their capacity as office holders</li>
<li>Damages or compensation awarded against officers personally</li>
<li>Investigation costs from regulatory enquiries (including from the Registrar of Incorporated Societies)</li>
<li>Employment-related claims against officers (personal grievances directed at the governance level)</li>
</ul>

<h2>Audit Your Current Cover</h2>
<p>If your incorporated society has D&O or Association Liability cover, check the policy wording:</p>
<ul>
<li>Are all officers and committee members named as insured persons?</li>
<li>Does the policy cover civil liability claims under statute?</li>
<li>Are investigation costs covered, not just defence costs for proceedings that have commenced?</li>
<li>Is the policy limit adequate for your society\'s assets and activities?</li>
</ul>
<p>A specialist charity and community organisation broker can review your existing policy against the new Act\'s requirements and identify any gaps.</p>
    `,
  },
  {
    slug: "public-liability-charity-events-nz",
    title: "Running a Charity Event? Here's What Your Public Liability Policy Needs to Cover",
    excerpt: "A charity gala, fun run or community fair carries real public liability risk. What to check in your policy, the rules for rides and inflatables, and why \"it's for a good cause\" won't pay a personal injury claim.",
    date: "2026-11-01",
    author: 'The CharityInsurance Crew',
    readTime: "6 min read",
    category: "Event Cover",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>Charity events are where communities come together, and they are also where things go wrong. A wet floor, a temporary structure that gives way, a car park incident or food that makes people ill: the list of things that can happen at a public event is long, and the liability is real.</p>

<h2>The Starting Point: Does Your Policy Actually Cover Events?</h2>
<p>Many charities assume their annual public liability policy automatically covers every event they run. That is not always the case. Key questions to ask your broker:</p>
<ul>
<li>Does the policy cover all events, or only events at your usual premises?</li>
<li>Is there a maximum attendance limit above which events are excluded?</li>
<li>Are external venues covered, or only premises you own or lease?</li>
<li>Does the policy cover events with rides, amusements or contractor-provided activities?</li>
<li>Is food service, including food stalls and donated food, covered under the policy?</li>
</ul>
<p>Each of these can be a gap, and each can usually be addressed in the policy, but only if you discuss it with your broker beforehand.</p>

<h2>Specific Risks at Charity Events</h2>

<h3>Rides, Inflatables and Temporary Structures</h3>
<p>Marquees, stages, bouncy castles and scaffolding must be set up by a competent person and checked before use. If a structure fails and injures someone, you face a public liability claim, and some policies set conditions on who may erect larger temporary structures, so check your wording.</p>
<p>Mechanical rides are regulated. WorkSafe's <a href="https://www.worksafe.govt.nz/topic-and-industry/amusement-devices" target="_blank" rel="noopener noreferrer">amusement devices</a> guidance explains that an owner must obtain a Certificate of Examination from an engineer, register the device with WorkSafe, and obtain a permit to operate from the local authority at least three days before use, with a new permit needed if the device is moved to a new site. WorkSafe advises event organisers to always use an operator who can demonstrate that the device is registered. Land-borne inflatables such as bouncy castles and inflatable slides do not meet the definition of an amusement device and do not need to be registered, but WorkSafe states that their operators still have duties under the Health and Safety at Work Act 2015.</p>

<h3>Food and Product Liability</h3>
<p>If your event serves food, whether prepared on-site, donated by a local bakery or provided by external caterers, product liability risk exists. A case of food poisoning from a sausage sizzle can lead to a claim against your organisation. Product liability is typically included in a comprehensive public liability policy, but verify this explicitly. The Ministry for Primary Industries also sets rules on when fundraising food sales need to be registered under the Food Act 2014; our article on <a href="/blog/fundraising-food-stalls-food-act-rules/">food rules for fundraisers</a> sets them out.</p>

<h3>Third-Party Contractors</h3>
<p>If you are hiring entertainment, rides, food trucks or security for your event, ask each contractor for their own certificate of public liability insurance. If a ride injures a patron, the primary claim may be against the ride operator, but claims may also be made against your organisation as event organiser. Make sure your policy covers your liability as organiser.</p>

<h3>Alcohol</h3>
<p>Events where alcohol is sold need the right licence, so talk to your local council's alcohol licensing team early. Tell your insurer if alcohol will be sold or supplied. Claims arising from incidents involving intoxicated attendees can be complex, and some policies exclude or restrict liquor liability, so discuss it clearly with your broker.</p>

<h3>Car Parks</h3>
<p>Public areas next to your event, including informal car parks, are often where incidents occur. Make sure your policy covers the full footprint of your event, not just your formal premises.</p>

<h2>Volunteers on the Day</h2>
<p>WorkSafe's <a href="https://www.worksafe.govt.nz/managing-health-and-safety/getting-started/understanding-the-law/volunteers/volunteers-key-things-to-know/" target="_blank" rel="noopener noreferrer">volunteer guidance</a> distinguishes volunteer workers, who are treated as workers, from casual volunteers, who are treated as other persons at a workplace alongside visitors and customers. Organisations covered by the Health and Safety at Work Act 2015 must eliminate or minimise risks, provide information, training, instruction or supervision, and have an emergency plan. Organisations not covered by the Act still have a common law duty to take reasonable care of the people involved in their activities. A short briefing for event volunteers on exits, first aid and who is in charge goes a long way.</p>

<h2>What If You Are Using Council or Other Venue Space?</h2>
<p>When running an event in a public park, council venue or third-party location, the venue operator will often require a certificate of public liability insurance and may specify a minimum limit. Check the requirement early, because the limit you hold may not match it. Your broker can issue the certificate once cover is confirmed.</p>

<h2>Event Cancellation: A Separate Risk</h2>
<p>If your event is a major fundraiser and it has to be cancelled because of extreme weather, venue damage or another unforeseen circumstance, event cancellation insurance can cover irrecoverable costs such as booking fees, marketing spend and deposits. This is separate from public liability and worth considering for events with significant upfront commitments.</p>

<h2>Before Every Event: Talk to Your Broker</h2>
<p>The simplest risk management step is to contact your broker before any significant event and confirm your cover. It takes minutes, and the alternative, discovering you are not covered after an incident, is far more costly. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: WorkSafe, Amusement devices; WorkSafe, Volunteers: key things to know. Checked 1 November 2026.</em></p>
`,
  },
  {
    slug: 'nz-charity-privacy-breach-what-to-do',
    title: 'Your Charity Has Suffered a Privacy Breach. What Happens Next?',
    excerpt: 'The Privacy Act 2020 requires charities to report breaches likely to cause serious harm. What the Privacy Commissioner expects, the new IPP3A rule from May 2026, and where cyber insurance fits.',
    date: '2026-10-15',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Cyber & Privacy',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>The Privacy Act 2020 requires every organisation that holds personal information, including charities and not-for-profits, to report notifiable privacy breaches. A breach is notifiable if it has caused, or is likely to cause, serious harm to the people affected. Here is what the response looks like in practice, what has changed recently, and where insurance fits.</p>

<h2>What Counts as a Notifiable Privacy Breach?</h2>
<p>The Office of the Privacy Commissioner's guidance on <a href="https://www.privacy.org.nz/responsibilities/privacy-breaches/" target="_blank" rel="noopener noreferrer">privacy breaches</a> describes a breach as personal information that should have been held securely ending up where it should not, whether by accident or on purpose. It must be notified if it "has caused (or is likely to cause) anyone serious harm". The Commissioner lists examples of serious harm including financial fraud, identity theft, psychological or emotional harm, and threats to a person's safety.</p>
<p>The Commissioner's <a href="https://www.privacy.org.nz/responsibilities/privacy-breaches/notify-us/evaluate/" target="_blank" rel="noopener noreferrer">self-assessment tool</a> asks organisations to weigh several factors:</p>
<ul>
<li>How sensitive the information is, bearing in mind that context matters</li>
<li>Who received it, and whether they are likely to cause harm</li>
<li>The types of harm that could follow and how likely they are</li>
<li>What has already been done to contain the breach, such as recovering the information or remotely wiping a device</li>
<li>Whether security measures such as encryption were in place</li>
</ul>
<p>The guidance also asks organisations to consider whether the people affected are particularly vulnerable. Charities often hold exactly the kind of information that weighs heavily in that assessment: health and support records, details about family violence or housing, and donor financial information.</p>

<h2>How Quickly to Notify</h2>
<p>Notify the Privacy Commissioner and the affected people "as soon as you are practically able", using the Commissioner's online NotifyUs tool. The Act does not set a fixed deadline, but in a <a href="https://www.privacy.org.nz/news/statements-media-releases/how-long-is-72-hours/" target="_blank" rel="noopener noreferrer">May 2024 statement</a> the Office said "Our expectation is that you will do this within 72 hours of becoming aware that it's a notifiable breach", describing that as a guide rather than a hard deadline. Its advice where an organisation is unsure is simple: "if you're not sure, please notify."</p>
<p>There are limited exceptions to notifying affected people, for example where notification would be likely to endanger someone's safety or be harmful to their health, and notification can be delayed where it would put the security of the information at risk for the time being. The Commissioner's tool notes that the duty returns if the circumstances change. Failing to report a notifiable breach to the Commissioner is an offence, and the Commissioner's guidance says it "may result in a fine of up to $10,000."</p>

<h2>A New Rule on Information Collected From Others</h2>
<p>A further obligation took effect this year. The Privacy Amendment Act 2025 added Information Privacy Principle 3A, which the Commissioner's <a href="https://www.privacy.org.nz/resources-and-learning/a-z-topics/ipp3a/" target="_blank" rel="noopener noreferrer">IPP3A guidance</a> says "came into force on 1 May 2026". When an organisation collects personal information about someone from another source, such as a referral from another agency or details about a family member, it must take reasonable steps to tell that person about the collection, its purpose and their rights, unless an exception applies. Referral-based services should check their intake processes against it.</p>

<h2>What a Breach Costs</h2>
<p>The costs of a breach are rarely limited to fixing the system. A typical response involves forensic work to establish what was accessed, legal advice on notification and on any Commissioner inquiry, the staff time and cost of contacting everyone affected, support for people at risk of fraud, and communication with donors, funders and the public. Systems may be offline while all of this happens. Complaints that are not resolved can also go to the Human Rights Review Tribunal, which can award damages.</p>

<h2>How Cyber Insurance Helps</h2>
<p>Cyber insurance is designed around the costs of responding to an incident. Depending on the policy wording, it can respond to:</p>
<ul>
<li>Forensic investigation to establish what happened</li>
<li>Legal advice, including during a Privacy Commissioner inquiry</li>
<li>The cost of notifying affected individuals</li>
<li>Support for affected people, such as identity monitoring</li>
<li>Public relations and reputation management</li>
<li>Business interruption while systems are restored</li>
</ul>
<p>Without cover, those costs fall on the organisation's reserves. Many policies also give access to an incident response team from the first call, which matters when the clock for notification is already running. Check the wording for how it treats breaches caused by suppliers; our article on <a href="/blog/supplier-cyber-breach-charity-obligations/">supplier cyber breaches</a> covers that situation.</p>

<h2>Prevention Comes First</h2>
<p>Insurance pays for the response, but prevention is cheaper. Core steps for charities include:</p>
<ul>
<li>Using a reputable client or donor management system with strong access controls</li>
<li>Turning on multi-factor authentication for every account that holds personal information</li>
<li>Limiting access to the people who need it</li>
<li>Keeping a written retention and disposal policy, and following it</li>
<li>Training staff and regular volunteers on privacy obligations</li>
<li>Having a documented breach response plan, so everyone knows who to call and what to do in the first 24 hours</li>
</ul>

<h2>Getting the Right Cyber Cover</h2>
<p>Cyber policies vary widely in what they include. A specialist can help you find cover that responds to the full incident response, including the legal, notification and support costs that make up most of the bill. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Office of the Privacy Commissioner, Privacy breaches, NotifyUs self-assessment, How long is 72 hours? and IPP3A guidance. Checked 15 October 2026.</em></p>
`,
  },
  {
    slug: 'sports-club-insurance-nz-complete-guide',
    title: 'The Complete Guide to Insurance for NZ Sports Clubs',
    excerpt: 'Sports clubs face a unique mix of public liability, volunteer, equipment, and governance risks. This guide covers everything you need to know about protecting your club — from junior grades to senior competitions.',
    date: '2026-02-28',
    author: 'The CharityInsurance Crew',
    readTime: '9 min read',
    category: 'Sector Guides',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>New Zealand\'s sports sector is one of the country\'s great social assets. From junior cricket clubs to veteran rugby sides, from surf lifesaving associations to mountain biking clubs, sport brings communities together and underpins physical wellbeing nationwide. Behind the scenes, sports clubs are typically volunteer-run incorporated societies with limited budgets and significant liability exposure. Getting the right insurance is both a legal obligation and a practical necessity.</p>

<h2>The Core Insurance Requirements for Sports Clubs</h2>

<h3>Public Liability</h3>
<p>Public liability is non-negotiable for any sports club. If a spectator is injured at your ground, a ball breaks a car window, or a visitor slips on your premises, a liability claim can follow. Public liability insurance covers your legal defence costs and any damages awarded.</p>
<p>Coverage levels: Most sports clubs should carry at least $1M to $2M in public liability. Clubs that own their grounds or have large public attendance at events should consider $5M+. Some national sporting bodies require minimum cover levels for affiliated clubs.</p>

<h3>Association Liability (D&O)</h3>
<p>Your club\'s committee members are personally exposed under the Incorporated Societies Act 2022. Association Liability (equivalent to D&O) protects committee members against personal claims arising from their governance role. This includes:</p>
<ul>
<li>Employment disputes involving club staff or paid coaches</li>
<li>Financial mismanagement allegations</li>
<li>Health and safety failures</li>
<li>Disputes with members arising from committee decisions</li>
</ul>

<h3>Voluntary Workers Accident</h3>
<p>Most sports club volunteers are covered by ACC for physical injuries. But as discussed in our full article on volunteer insurance, ACC weekly compensation is only available to people who were employees, self-employed or shareholder-employees when injured, so retired, student and other non-earning volunteers receive treatment support but no income replacement. Voluntary Workers Accident insurance supplements ACC with a weekly benefit that does not depend on earnings, and a specified death benefit.</p>

<h3>Property and Equipment</h3>
<p>Club equipment — uniforms, balls, training gear, timing equipment, scoreboards, maintenance machinery — represents a significant asset. Property insurance covering theft, accidental damage, and fire should be in place for all significant club property. Consider replacement value, not book value, when setting sums insured.</p>

<h2>Sport-Specific Considerations</h2>

<h3>Adventure Sports and High-Risk Activities</h3>
<p>Clubs involved in high-risk activities — climbing, white water kayaking, paragliding, motor sports — face a more complex insurance landscape. Standard public liability policies typically exclude or restrict cover for these activities. Specialist adventure sports or high-risk activity cover is required.</p>

<h3>Junior and Youth Programmes</h3>
<p>Any programme involving under-18s carries heightened duty of care obligations. Your public liability policy must specifically extend to activities with minors. Under the Children\'s Act 2014 and Vulnerable Children Act 2014, you also have police-vetting obligations for coaches and supervisors working with young people.</p>

<h3>Away Games and Regional Travel</h3>
<p>Transport of team members to away games — particularly if using club-owned vehicles or members\' private vehicles — requires specific insurance review. Club-owned vehicles should be on a motor fleet policy. Members using personal vehicles for club purposes may find their personal insurance doesn\'t extend to club use.</p>

<h3>Overseas Tours</h3>
<p>Club tours overseas require travel insurance for all participants. ACC cover does not extend offshore. Ensure travel insurance includes: medical cover, cancellation cover, and cover for the specific sports activities undertaken during the tour.</p>

<h2>National Sporting Body Requirements</h2>
<p>Many national sporting bodies (NSBs) set minimum insurance requirements for affiliated clubs. Before arranging your own insurance, check what your NSB requires. Some NSBs also provide blanket insurance schemes for affiliated clubs at preferential rates — though these are not always comprehensive and may have gaps worth noting.</p>

<h2>The Annual Review</h2>
<p>A sports club\'s activities and assets change over time. Review your insurance annually against:</p>
<ul>
<li>Any changes in the types of activities you run (new programmes, higher-risk events)</li>
<li>Significant changes in equipment value</li>
<li>Changes in the number of paid staff or volunteers</li>
<li>Any changes to your ground or facilities</li>
<li>New sponsorship or funding that may require specified cover levels</li>
</ul>
<p>A specialist sports and not-for-profit insurance broker can make this review straightforward — and ensure you\'re not paying for cover you don\'t need or missing cover you do.</p>
    `,
  },
  {
    slug: "church-insurance-nz-unique-risks",
    title: "Why Standard Insurance Doesn't Work for Churches, and What Does",
    excerpt: "Churches and faith communities run a far wider range of activities than a standard insurer expects. From counselling to food pantries, heritage buildings to youth work, here is how to get the right cover.",
    date: "2026-11-01",
    author: 'The CharityInsurance Crew',
    readTime: "6 min read",
    category: "Sector Guides",
    image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>A church is rarely just a place of worship. Faith communities run community meals, food pantries, counselling, youth programmes, school chaplaincy, social housing, aged care and more. Insurers that do not understand this breadth can write policies that leave some of those activities uncovered.</p>

<h2>The Breadth of What Churches Do</h2>
<p>Consider a mid-sized urban church. In any given week it might be running:</p>
<ul>
<li>Sunday worship services with a large congregation</li>
<li>A weekday community lunch that welcomes people who are homeless or at risk</li>
<li>An after-school programme for primary-age children</li>
<li>Evening pastoral counselling sessions</li>
<li>A Friday night youth group</li>
<li>Volunteer transport of older members of the congregation to appointments</li>
</ul>
<p>Each of these activities carries a distinct risk profile. A property and liability policy designed for a retail business will not adequately cover this range, and a church policy written years ago may not reflect what the church does now.</p>

<h2>Key Covers for Faith Communities</h2>

<h3>Property, Including Heritage Buildings</h3>
<p>Many churches occupy heritage or historic buildings. These need specialist attention because:</p>
<ul>
<li>Rebuild costs for heritage structures are usually higher than for modern construction</li>
<li>Period-appropriate materials, craftsmanship and architectural features may need to be reinstated</li>
<li>Standard replacement cost calculations often fall short</li>
</ul>
<p>A reinstatement valuation from a valuer experienced with heritage buildings is the starting point. Ask your broker to place cover with an insurer that understands faith community property, and review the sum insured regularly. Our article on <a href="/blog/charity-property-underinsurance-nz/">underinsured charity buildings</a> explains why.</p>

<h3>Counselling and Pastoral Care</h3>
<p>Pastoral counselling or advice, formal or informal, creates professional liability risk. If a person who received counselling, or their family, later alleges harm from advice given, professional indemnity insurance can cover defence costs and any damages awarded, subject to the policy terms. Check that the policy extends to volunteer counsellors as well as paid staff.</p>

<h3>Youth Programmes and Children's Work</h3>
<p>Oranga Tamariki's <a href="https://www.orangatamariki.govt.nz/working-with-children/childrens-act-requirements/about-the-act/" target="_blank" rel="noopener noreferrer">overview of the Children's Act 2014</a> describes safety checking of the government children's workforce and the adoption of child protection policies by the agencies the Act covers. Churches running programmes funded by government agencies should check whether those requirements apply to them. Every church working with children should have its own written vetting and safeguarding policy, and your public liability policy must specifically extend to children's activities. Insurers ask how leaders are vetted, supervised and trained, and the answers shape the cover offered.</p>

<h3>Safeguarding and Abuse Liability</h3>
<p>This is a sensitive but critical cover. Many public liability policies exclude abuse claims or cap them at a low sub-limit. Abuse liability cover, where it is available, responds to claims arising from allegations of physical, emotional or sexual abuse by leaders, staff or volunteers, and typically pays defence costs while allegations are being dealt with. Claims can surface many years after the events concerned, so the wording in place at the time matters long after the policy has been replaced.</p>

<h3>Volunteers</h3>
<p>WorkSafe's <a href="https://www.worksafe.govt.nz/managing-health-and-safety/getting-started/understanding-the-law/volunteers/volunteers-key-things-to-know/" target="_blank" rel="noopener noreferrer">volunteer guidance</a> explains that volunteer workers are classed as workers, while casual volunteers are classed as other persons at a workplace, alongside visitors. Organisations covered by the Health and Safety at Work Act 2015 must eliminate or minimise health and safety risks to them, and organisations not covered by the Act still have a common law duty to take reasonable care of the people involved in their activities.</p>

<h3>Volunteer Transport</h3>
<p>If volunteers drive people to services, events or appointments in their own vehicles, there can be a gap between the volunteer's own motor policy and the church's liability cover. Our article on <a href="/blog/volunteer-drivers-own-cars-insurance/">volunteer drivers and their own cars</a> explains who is covered and what to check.</p>

<h2>Working with a Specialist</h2>
<p>Some brokers and insurers work extensively with faith communities and understand the activities, buildings and liability profile involved. Whoever you use, the test is whether they ask about everything the church does, not just the worship services, and structure cover around the answers.</p>

<h2>The Annual Review Question</h2>
<p>Every year at renewal, review your activities list honestly. Have you started a new community programme, added paid staff, taken on a new building, begun hiring out the hall or started a social enterprise? Each of these changes your risk profile, and potentially your coverage gap. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including churches. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Oranga Tamariki, About the Children's Act; WorkSafe, Volunteers: key things to know. Checked 1 November 2026.</em></p>
`,
  },
  {
    slug: 'charity-property-underinsurance-nz',
    title: "The Hidden Cost: Why Charity Buildings Are Often Underinsured",
    excerpt: "If your building's sum insured has not kept pace with rebuild costs, a total loss could leave a large shortfall. How to check your cover, what natural hazards cover does and does not include, and how to fix a gap.",
    date: "2026-11-15",
    author: 'The CharityInsurance Crew',
    readTime: "6 min read",
    category: 'Property Cover',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Ask a community organisation whether its building is adequately insured and the answer is usually yes. Ask when it last had a professional rebuild cost valuation and the answer is often much less certain. That gap between assumed and actual cover is one of the most common and costly problems for charities that own property, and it usually only comes to light after a fire, flood or earthquake.</p>

<h2>Why Underinsurance Is So Common</h2>

<h3>The Sum Insured Was Set Years Ago</h3>
<p>Many organisations set a building sum insured when they first bought or insured the property, then renewed year after year without revisiting it. Building and labour costs change over time, so a figure that was right a decade ago may now fall well short of what a rebuild would cost.</p>

<h3>Market Value Is Not Rebuild Cost</h3>
<p>Community halls, churches, marae and other special-purpose buildings can have a modest market value but a high rebuild cost, because of their size, construction, materials or heritage features. A sum insured based on market value, a rating valuation or the original purchase price can leave a large gap.</p>

<h3>Improvements Were Never Added</h3>
<p>Extensions, new kitchens, heating, roofing, solar panels and accessibility work all add to the cost of a rebuild. If the insurer is not told and the sum insured is not updated, the improvements may be only partly covered.</p>

<h3>Rebuild Costs Go Beyond Construction</h3>
<p>A total loss usually involves more than putting up a new building. Demolition and site clearance, professional fees, consents and the cost of building to the standards that apply at the time can all add to the bill. Ask whether your sum insured allows for each of them.</p>

<h2>What Underinsurance Means in a Claim</h2>
<p>As a simple example, if a hall is insured for $1 million but would cost $1.5 million to rebuild, a total loss leaves the organisation $500,000 short. For a trust that owns its hall outright, that gap can be the difference between rebuilding and closing.</p>
<p>Some policies also include an averaging or co-insurance condition. Where it applies and the building is significantly underinsured, the insurer can reduce a partial loss claim in proportion to the shortfall, not just a total loss. Check your policy wording for any such condition.</p>

<h2>Natural Hazards and Community Buildings</h2>
<p>Charities sometimes assume the Natural Hazards Commission Toka Tū Ake will pick up part of an earthquake or flood loss. NHC's <a href="https://www.naturalhazards.govt.nz/insurance-and-claims/about-nhcover/" target="_blank" rel="noopener noreferrer">About NHCover page</a> explains that its cover applies to dwellings insured under a home insurance policy that includes fire cover, with a building cover cap of generally $300,000 plus GST per dwelling. Halls, churches, offices and other non-residential buildings are not dwellings, so their natural hazard cover depends entirely on the organisation's own policy and sum insured. Our guide to <a href="/blog/natural-hazards-cover-charity-buildings/">natural hazards cover for charity buildings</a> explains which buildings qualify.</p>
<p>Older masonry buildings bring a further question. The earthquake-prone building system is changing, and MBIE's <a href="https://www.mbie.govt.nz/about/news/have-your-say-on-draft-earthquake-prone-building-guidance" target="_blank" rel="noopener noreferrer">October 2026 update</a> says the new system applies from 1 July 2027. A change in a building's status does not change its rebuild cost, so the sum insured still needs checking. See our article on <a href="/blog/earthquake-prone-building-changes-halls-churches/">the earthquake-prone building changes</a>.</p>

<h2>How to Check Whether You Are Underinsured</h2>

<h3>Step 1: Find Your Current Sum Insured</h3>
<p>Your policy schedule shows the building sum insured, which is generally the most the insurer will pay for that building. Note whether it is described as a replacement, reinstatement or indemnity value, as these respond differently.</p>

<h3>Step 2: Get a Rebuild Cost Estimate</h3>
<p>A rebuild cost valuation from a registered valuer or quantity surveyor gives you an independent figure to compare against. For a complex or heritage building, a professional estimate is far more reliable than an online calculator, which is best used as a cross-check. Keep the report on file and set a date for the next one.</p>

<h3>Step 3: Compare and Update</h3>
<p>If the estimate is higher than your sum insured, talk to your insurer or broker about increasing it before the next renewal. Record the decision in the board minutes, since property is often a charity's largest asset and keeping it protected is part of the board's governance role.</p>

<h2>Indexed Sums Insured</h2>
<p>Some policies offer a sum insured that is adjusted automatically at renewal in line with a building cost index. It can reduce the risk of falling behind between valuations, but it does not replace a periodic professional valuation, particularly after alterations or for unusual buildings. Ask your insurer or broker whether it is available on your policy.</p>

<h2>Get Your Property Cover Reviewed</h2>
<p>A current rebuild cost estimate is a low-cost step with potentially large consequences if it is skipped. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Natural Hazards Commission Toka Tū Ake, About NHCover; Ministry of Business, Innovation and Employment, Have your say on draft earthquake-prone building guidance. Checked 15 November 2026.</em></p>
`,
  },
  {
    slug: 'nfp-insurance-nz-complete-guide',
    title: 'The Complete Guide to Not-for-Profit Insurance in New Zealand',
    excerpt: 'Every NFP needs insurance, but the landscape is complex. This plain-English guide covers every cover type, who needs what, and how to find the right broker for your organisation.',
    date: '2026-05-01',
    author: 'The CharityInsurance Crew',
    readTime: '10 min read',
    category: 'Insurance Basics',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Not-for-profit insurance in New Zealand is a genuine specialist market — and the difference between a generic commercial policy and one designed for NFPs can be significant. This guide covers everything your organisation needs to know, from the core covers every charity should have to the niche products that protect specific types of organisations.</p>

<h2>Why NFPs Need Specialist Insurance</h2>
<p>Not-for-profit organisations present a risk profile that is fundamentally different from commercial businesses. They typically combine paid staff and volunteers, operate multiple activities under a single entity, rely on grant or donation income, and often manage community or heritage assets. Generic commercial insurance is built for businesses with straightforward commercial activities — it frequently contains exclusions and gaps that only become apparent when a claim is made.</p>
<p>Specialist NFP insurers like Chubb, AIG, Zurich, Berkley, and Concordia Underwriting have spent decades developing products that understand this profile. Their policies are structured to address the actual risks that charities, sports clubs, churches, and community groups face — not the risks of a retail business or professional services firm.</p>

<h2>The Core Covers Every NFP Should Consider</h2>

<h3>Public Liability Insurance</h3>
<p>Public liability insurance covers your organisation if a member of the public is injured or has their property damaged as a result of your activities or premises. This is the foundational cover for any organisation that has public contact — events, premises, programmes, or activities that involve people outside your core team. In New Zealand, public liability for NFPs typically starts at $1M and goes to $10M or more for larger organisations.</p>
<p>Many grant funders, venue hire agreements, and local authority permits require evidence of a minimum level of public liability insurance. Without it, you may be unable to access the funding or venues your organisation depends on.</p>

<h3>Trustee Liability / D&O Insurance</h3>
<p>Trustee Liability insurance (also known as Directors and Officers or D&O insurance) protects the individual trustees, board members, and committee members of your organisation from personal financial exposure arising from their governance roles. Charitable status does not protect individuals from personal liability — and the Incorporated Societies Act 2022 has made officer duties more explicit and enforceable than ever.</p>
<p>Claims against trustees can arise from employment disputes, financial mismanagement, health and safety failures, regulatory investigations, and decisions that harm beneficiaries or creditors. Defence costs alone can run to tens of thousands of dollars. Trustee Liability insurance responds to these costs so individual board members are not left to fund their own defence.</p>

<h3>Volunteer Personal Accident Insurance</h3>
<p>ACC covers most physical injuries in New Zealand, including injuries to volunteers. However, ACC has important limitations: weekly compensation is only available to people who were earning when injured, so non-earning volunteers receive no income replacement, and it doesn't cover all types of harm. Volunteer Personal Accident insurance supplements ACC, providing benefits that do not depend on earnings and covering gaps that ACC cannot address. For organisations with significant volunteer workforces, this is an important cover.</p>

<h3>Professional Indemnity Insurance</h3>
<p>Professional indemnity insurance covers claims arising from professional advice or services your organisation provides. This is relevant for any NFP that delivers counselling, budgeting advice, legal advocacy, educational services, or other professional or quasi-professional activities. The standard of care expected does not diminish because your services are delivered for free — professional indemnity covers your defence costs and any damages awarded regardless of whether a fee was charged.</p>

<h3>Employers Liability Insurance</h3>
<p>If your organisation employs paid staff, employers liability insurance is essential. It covers claims from employees for work-related injury or illness that falls outside ACC's scope. In New Zealand, employers also have obligations under the Health and Safety at Work Act 2015, and statutory liability insurance can cover defence costs in a prosecution under this legislation. Fines under the Health and Safety at Work Act 2015 cannot lawfully be insured (section 29 of that Act).</p>

<h3>Cyber Insurance</h3>
<p>The Privacy Act 2020 introduced mandatory reporting requirements for serious privacy breaches. NFPs hold significant personal data — donor records, beneficiary information, health data, employment records — that creates real cyber risk. Cyber insurance covers the costs of responding to a data breach: forensic investigation, legal advice, individual notification, regulatory engagement, and business interruption. For organisations holding sensitive data about vulnerable people, cyber insurance is no longer optional.</p>

<h3>Property and Contents Insurance</h3>
<p>Any organisation that owns or is responsible for buildings, contents, or equipment needs adequate property cover. The critical issue for NFPs is ensuring the sum insured reflects current replacement cost — not historical purchase price. Construction cost inflation in New Zealand since 2020 has been significant, and many community buildings are materially underinsured as a result.</p>

<h2>How to Find the Right Insurance Broker</h2>
<p>Not all insurance brokers understand the NFP sector. The specialist charity and not-for-profit insurance market in New Zealand is served by a relatively small number of brokers who have genuine expertise in this space. When selecting a broker, look for:</p>
<ul>
<li>Direct relationships with specialist NFP underwriters (Chubb, AIG, Zurich, Berkley, Concordia, QBE)</li>
<li>Experience with your specific type of organisation (charity, sports club, church, disability provider, etc.)</li>
<li>Willingness to explain cover in plain English without jargon</li>
<li>Proactive review at renewal to ensure cover keeps pace with your activities</li>
<li>Availability when you need to make a claim — not just at renewal</li>
</ul>
<p>CharityInsurance.co.nz matches NZ charities, sports clubs, and community organisations with personally vetted brokers who specialise in this sector. Our matching service is free and carries no obligation.</p>

<h2>What Does NFP Insurance Cost?</h2>
<p>Insurance costs vary significantly by organisation size, activity type, and the covers selected. A small sports club might pay $600–$1,500/year for basic public liability and association liability. A mid-sized charity with a full package (public liability, D&O, professional indemnity, cyber) might pay $4,000–$12,000/year. A large social service provider with commercial premises and significant staff might pay $20,000+/year.</p>
<p>The key is getting quotes from specialist underwriters through an experienced broker — not purchasing generic commercial cover from a comparison website. The difference in both price and coverage adequacy is usually material.</p>

<h2>Internal Links for Further Reading</h2>
<p>For organisation-specific guidance, see our pages on <a href="/organisations/registered-charities/">registered charity insurance</a>, <a href="/organisations/sports-clubs/">sports club insurance</a>, <a href="/organisations/churches-religious/">church insurance</a>, and <a href="/organisations/community-groups-trusts/">community group insurance</a>. For cover-type detail, see our <a href="/coverage/">coverage types guide</a>. To compare specialist insurers, see our <a href="/compare/">insurer comparison</a>.</p>
    `,
  },
  {
    slug: 'aged-care-charity-insurance-nz',
    title: "Insurance for Aged Care Charities and Rest Homes",
    excerpt: "Not-for-profit aged care providers combine care, governance, property, privacy and regulatory risk. What boards should check, including how natural hazards cover now applies to rest homes.",
    date: "2026-11-15",
    author: 'The CharityInsurance Crew',
    readTime: "7 min read",
    category: 'Organisation Types',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Some rest homes, retirement villages and dementia care units are run by charitable trusts, religious and welfare organisations and other not-for-profit bodies. They care for some of the most vulnerable people in the community, and they combine more types of risk than almost any other charity: care quality, governance, specialist buildings, a large workforce and sensitive health information. Boards often find their insurance has not kept pace with the organisation.</p>

<h2>A Layered Risk Profile</h2>
<p>A not-for-profit aged care provider typically needs to think about professional or care liability (claims about the quality of care), trustee and management liability (claims about the board's decisions), property (complex buildings with specialist services), employment (a large care workforce), cyber and privacy (resident health records) and statutory liability (a heavily regulated environment). Each is usually a separate cover or section, and the gaps tend to sit between them.</p>

<h2>Care and Professional Liability</h2>
<p>Allegations that care was inadequate, inappropriate or negligent are the central liability exposure for aged care. They can arise from medication errors, falls, pressure injuries, missed changes in a resident's condition or failure to follow a care plan. Professional or care liability cover is designed to respond to claims of this kind, including defence costs, but policies vary in how they define the services covered, so check that the wording matches what you actually provide.</p>
<p>Complaints may also go to the Health and Disability Commissioner (HDC). HDC's <a href="https://hdc.org.nz/making-a-complaint/complaint-process" target="_blank" rel="noopener noreferrer">complaint process page</a> explains that outcomes include an apology, recommended changes that HDC follows up, referral to another agency, and, after a formal investigation, a finding that a person's rights were breached. HDC states that a formal investigation is a serious step that often takes about two years, and that very rarely a provider found in breach is referred to the Director of Proceedings. Responding to an investigation takes time and often legal help, so ask whether your policy covers the costs of responding to HDC and other regulators.</p>

<h2>Trustee Liability: Protecting the Board</h2>
<p>Board members of aged care charities make decisions about resident welfare, staffing, capital works, finances and compliance, and they can be personally exposed. Under section 44 of the <a href="https://legislation.govt.nz/act/public/2015/70/en/2025-04-05B.pdf" target="_blank" rel="noopener noreferrer">Health and Safety at Work Act 2015</a>, an officer of a PCBU must exercise due diligence to ensure the organisation complies with its duties, including keeping up to date on health and safety matters, understanding the hazards of the operation and checking that it has adequate resources and processes. Trustee or management liability cover can pay defence costs for claims and investigations arising from board decisions. Section 29 of the same Act makes insurance against fines under the Act unlawful, so no policy can pay a fine imposed on the organisation or an officer.</p>

<h2>Property: Getting the Sum Insured Right</h2>
<p>Aged care buildings are expensive to rebuild. Nurse call systems, sprinklers, hoists, specialist bathrooms and clinical fit-out all add to the cost, and a valuation done on general commercial rates or several years ago is likely to be too low. A quantity surveyor or valuer with healthcare experience can provide a rebuild cost estimate before your next renewal. Our guide to <a href="/blog/charity-property-underinsurance-nz/">underinsured charity buildings</a> sets out the steps.</p>
<p>Natural hazard cover deserves a specific check. Section 6(2) of the <a href="https://legislation.govt.nz/act/public/2023/1/en/latest/" target="_blank" rel="noopener noreferrer">Natural Hazards Insurance Act 2023</a> treats buildings used for long-term accommodation for the elderly as dwellings, and the Natural Hazards Commission's <a href="https://www.naturalhazards.govt.nz/insurance-and-claims/about-nhcover/" target="_blank" rel="noopener noreferrer">About NHCover page</a> confirms that a rest home is treated as a dwelling for damage first occurring on or after 1 July 2024. The Act excludes buildings used primarily for non-accommodation purposes, such as a hospital, so a facility offering both rest home and hospital-level care should confirm with its insurer how each part is classified. Our article on <a href="/blog/natural-hazards-cover-charity-buildings/">natural hazards cover for charity buildings</a> explains the caps and limits.</p>

<h2>Cyber and Privacy</h2>
<p>Aged care providers hold health histories, medication records, financial details and family contacts for current and former residents. Under the Privacy Act 2020, a privacy breach that has caused or is likely to cause serious harm must be notified. The Office of the Privacy Commissioner's <a href="https://privacy.org.nz/responsibilities/privacy-breaches/notify-us" target="_blank" rel="noopener noreferrer">NotifyUs guidance</a> says notification must be made as soon as practicable, ideally within 72 hours of becoming aware of a notifiable breach, and that affected people should be told as soon as possible unless an exception applies. Cyber insurance can help with the costs of investigating and responding to a breach, including notifying residents and families. Our guide on <a href="/blog/nz-charity-privacy-breach-what-to-do/">what to do after a privacy breach</a> has more detail.</p>

<h2>Standards and Statutory Liability</h2>
<p>The Ministry of Health publishes guidance on implementing the Ngā Paerewa Health and Disability Services Standard (NZS 8134:2021) through its <a href="https://www.health.govt.nz/regulation-legislation/certification-of-health-care-services/standards/nga-paerewa-health-and-disability-services-standard/training-and-support" target="_blank" rel="noopener noreferrer">Ngā Paerewa training and support page</a>. Regulatory investigations under health and safety, privacy or health legislation can be costly even when the outcome is favourable. Statutory liability cover can respond to defence costs and some penalties where the law allows them to be insured, but not to fines under the Health and Safety at Work Act 2015.</p>

<h2>Get Your Cover Reviewed</h2>
<p>Aged care insurance usually needs to be structured around the specific services, buildings and governance of the organisation rather than bought as a standard charity package. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including aged care providers. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Health and Disability Commissioner, About the complaint process; Health and Safety at Work Act 2015, sections 29 and 44; Natural Hazards Insurance Act 2023, section 6; Natural Hazards Commission Toka Tū Ake, About NHCover; Office of the Privacy Commissioner, Notify us; Ministry of Health, Ngā Paerewa training and support. Checked 15 November 2026.</em></p>
`,
  },
  {
    slug: 'marae-insurance-nz',
    title: "Marae and Iwi Trust Insurance: What Every Kaitiaki Should Know",
    excerpt: "Marae and iwi trusts manage assets of deep cultural and financial significance. How governance structures, wharenui valuation, natural hazards and commercial assets shape their insurance.",
    date: '2026-12-01',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Organisation Types',
    image: 'https://images.unsplash.com/photo-1524494914823-8a0a5b25db48?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Marae and iwi trusts look after assets of deep cultural, spiritual and economic significance, from the wharenui and wharekai of the marae complex to farms, commercial property, fisheries interests and papakāinga housing. Their insurance needs reflect that range, and a generic commercial or charity policy rarely fits all of it.</p>

<h2>Understanding the Legal Structure</h2>
<p>The first step in any insurance review for a marae or iwi organisation is to be clear about its legal structure, because that shapes who carries governance duties and who needs to be insured. Common structures include:</p>
<ul>
<li>Māori land trusts, whose trustees care for and manage whenua on behalf of the landowners;</li>
<li>Māori incorporations, which are run by a committee of management elected by the shareholders;</li>
<li>marae committees and other groups registered as incorporated societies;</li>
<li>charitable trusts with Māori purposes, which may also be registered charities;</li>
<li>entities set up to hold and manage Treaty settlement assets, often with commercial subsidiaries.</li>
</ul>
<p>The Māori Land Court's guidance on <a href="https://www.maorilandcourt.govt.nz/en/maori-land/manage-your-land/appoint-trustees-or-committee" target="_blank" rel="noopener noreferrer">trustees and committee members</a> explains that Māori trustees and committee of management members are responsible for caring for and managing whenua on behalf of landowners, and that landowners nominate trustees and elect committee members, who are then confirmed and appointed by a judge or registrar. The Court's page on <a href="https://www.maorilandcourt.govt.nz/en/maori-land/manage-your-land/review-or-change-and-incorporation" target="_blank" rel="noopener noreferrer">reviewing or changing an incorporation</a> notes that a shareholder can apply to remove a committee member on grounds that include failing to carry out their duties satisfactorily or breaching the Act or the incorporation's constitution.</p>
<p>Where a marae committee is an incorporated society, the Companies Office's guide to <a href="https://is-register.companiesoffice.govt.nz/help-centre/running-your-incorporated-society/committees-and-officers/" target="_blank" rel="noopener noreferrer">committees and officers</a> sets out six duties that every officer owes, including acting in good faith and in the best interests of the society, and exercising reasonable care and diligence. Each structure carries different duties and reporting obligations, so the insurance programme needs to match the entity, or entities, actually in place.</p>

<h2>Insuring Wharenui and Marae Buildings</h2>
<p>The buildings of the marae complex, including the wharenui, wharekai and wharepaku, are hard to value. Their significance is not purely financial: they carry whakapapa, history and community identity, and that loss cannot be measured in replacement cost alone.</p>
<p>Financial protection still has to be adequate. A sum insured based on standard construction rates is unlikely to reflect the cost of reinstating carved pou, tukutuku panels, kōwhaiwhai and other taonga features, which needs specialist practitioners such as kaiwhakairo and kairaranga. Ask your insurer or broker how the policy deals with these features, whether a specialist valuation is needed, and whether the cover is on a reinstatement or an agreed value basis.</p>
<p>Natural hazard damage is another point to check. The Natural Hazards Commission's <a href="https://www.naturalhazards.govt.nz/insurance-and-claims/about-nhcover/" target="_blank" rel="noopener noreferrer">About NHCover page</a> explains that NHCover applies to dwellings, defined as self-contained residential premises used, or capable of being used and intended to be used, as a home or holiday home. A wharenui or wharekai is not a dwelling, so damage to it from an earthquake, flood or landslide depends on the marae's own policy. Papakāinga homes may be dwellings, depending on how they are used and insured. Our guide to <a href="/blog/natural-hazards-cover-charity-buildings/">natural hazards cover for charity buildings</a> explains the difference.</p>

<h2>Public Liability for Hui and Tangihanga</h2>
<p>Marae host gatherings that can draw hundreds or thousands of people, including hui, tangihanga, kapa haka events and community celebrations. If a visitor is injured on the grounds or during an event, or their property is damaged, a liability claim can follow.</p>
<p>Food served at hui and tangihanga also raises product liability questions. Confirm with your insurer that your liability cover includes food you serve or sell, particularly for large events that use external caterers or include fundraising food sales. Our article on <a href="/blog/fundraising-food-stalls-food-act-rules/">food rules for fundraisers</a> covers the regulatory side, and if you hire out the wharekai or other buildings, see our guide to <a href="/blog/hiring-out-community-hall-insurance/">hiring out a community building</a>.</p>

<h2>Commercial Assets: Farms, Property and Enterprises</h2>
<p>Many iwi and larger Māori trusts manage commercial assets alongside their cultural and charitable activities. These might include:</p>
<ul>
<li>farming operations, which need rural liability, farm buildings, livestock and machinery cover;</li>
<li>commercial property, which needs building, liability and loss of rent cover;</li>
<li>fisheries and aquaculture interests, which need marine liability and property cover;</li>
<li>tourism and hospitality ventures, which need liability and business interruption cover;</li>
<li>forestry, which needs cover suited to forestry operations and plantations.</li>
</ul>
<p>Each of these needs its own insurance consideration, separate from the cover for charitable and community activities. The aim is a programme with no gaps between the commercial and the charitable parts of the organisation.</p>

<h2>Governance Liability</h2>
<p>Trustees and committee members of Māori organisations can face claims from beneficial owners, shareholders, members or others about how they carried out their roles, and as the Māori Land Court's guidance shows, there are formal routes for owners and shareholders to challenge how a trust or incorporation is run. Trustee or management liability insurance is designed to protect the individuals in these roles from the cost of defending and settling such claims, subject to its terms. The right limit depends on the size of the asset base and the activities involved, so it should be reviewed as the organisation grows. Our guide to <a href="/blog/trustee-liability-charity-nz/">trustee liability</a> explains how this cover works.</p>

<h2>Get Specialist Help</h2>
<p>Insurance for marae and iwi organisations benefits from someone who understands both Māori governance structures and the not-for-profit insurance market. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. <a href="/contact/">Get a Quote</a> and a specialist will be in touch within one business day.</p>

<p><em>Sources: Māori Land Court, Trustees and committee members, and Review or change an incorporation; Companies Office, Committees and officers; Natural Hazards Commission Toka Tū Ake, About NHCover. Checked 1 December 2026.</em></p>
`,
  },
  {
    slug: 'disability-support-insurance-nz',
    title: 'Insurance for Disability Support Organisations',
    excerpt: 'Not-for-profit disability support providers face care liability, funding contract requirements and sensitive data obligations. Here is what your board needs to know.',
    date: '2026-10-15',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Organisation Types',
    image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Disability support is delivered largely by not-for-profit organisations: community-based providers, iwi and kaupapa Māori organisations, and charitable trusts funded by government agencies. Their insurance needs are more complex than most other not-for-profits, reflecting the personal nature of the support, the sensitivity of the information held and the conditions attached to funding.</p>

<h2>Who Funds Disability Support Now</h2>
<p>Funding arrangements have changed in the last two years. In August 2024 the Ministry of Social Development announced the <a href="https://www.msd.govt.nz/about-msd-and-our-work/newsroom/media-releases/2024/transition-of-disability-support-services-to-msd.html" target="_blank" rel="noopener noreferrer">transition of Disability Support Services to MSD</a> from Whaikaha, the Ministry of Disabled People, with a dedicated business unit in place by October 2024. Providers whose contracts and insurance documents still refer to their old funding arrangements should check that their contract register, and the insurance requirements in each contract, reflect the current funder.</p>

<h2>Care Liability: The Cornerstone Cover</h2>
<p>Care liability, sometimes arranged as professional indemnity for care providers, covers claims arising from the quality of the support your workers deliver. If a disabled person or their whānau alleges that support was inadequate, inappropriate or negligent, this is the policy that responds.</p>
<p>Complaints about disability services can also go to the Health and Disability Commissioner. HDC's page on <a href="https://www.hdc.org.nz/making-a-complaint/formal-investigations/" target="_blank" rel="noopener noreferrer">formal investigations</a> explains that where a provider is found in breach, the final report may include recommendations such as changes to practice or an apology, and in rare, severe cases the provider may be referred to the Director of Proceedings, who decides whether to bring proceedings before a disciplinary tribunal or the Human Rights Review Tribunal. Responding to an investigation takes time and often legal advice, even when the outcome is favourable.</p>
<p>When reviewing a care liability or professional indemnity policy, check:</p>
<ul>
<li>The retroactive date, since claims can be made years after the support was delivered</li>
<li>Whether residential and overnight support is covered</li>
<li>Whether volunteers are covered alongside employed staff</li>
<li>Whether the limit reflects the scale of your services</li>
<li>Whether costs of responding to an HDC investigation are included</li>
</ul>

<h2>Funding Contract Requirements</h2>
<p>Government funding contracts commonly set minimum insurance requirements, and the levels and types differ from contract to contract. Read each contract's insurance clause rather than relying on a summary, list the requirements in one place, and confirm that every policy meets them. Falling short of a contracted insurance requirement is a breach of the contract, and it is far easier to fix at renewal than after a funder has asked for evidence.</p>

<h2>Cyber and Privacy</h2>
<p>Disability support organisations hold some of the most sensitive information in the sector: support plans, health assessments, medication details, behaviour support records, whānau contacts and financial information. Under the Privacy Act 2020, a breach likely to cause serious harm must be reported to the Privacy Commissioner and the people affected, and the Commissioner's guidance on <a href="https://www.privacy.org.nz/responsibilities/privacy-breaches/" target="_blank" rel="noopener noreferrer">privacy breaches</a> specifically asks organisations to consider whether the people affected are particularly vulnerable. For many disability providers, that will be the case.</p>
<p>The response to a serious breach involves forensic investigation, legal advice, notifying clients and their whānau, and disruption while systems are restored. Cyber insurance is designed around those costs, and for an organisation holding this kind of information it should be treated as core cover. Our article on <a href="/blog/nz-charity-privacy-breach-what-to-do/">what happens after a privacy breach</a> covers the notification rules in more detail.</p>

<h2>Client Transport</h2>
<p>Many providers transport clients to day programmes, appointments and outings. Check that the motor policy covers client transport as a declared use, and that mobility equipment such as wheelchairs, hoists and communication devices is covered while in the vehicle. Where support workers use their own cars, the worker's private motor policy is usually the first to respond to damage, and whether it covers driving clients depends on its wording. Ask workers to confirm with their insurer, and ask whether your own programme can respond to the organisation's liability for vehicles it does not own. Our article on <a href="/blog/volunteer-drivers-own-cars-insurance/">volunteer drivers and their own cars</a> covers the licensing and reimbursement rules that also apply.</p>

<h2>Employment Liability</h2>
<p>Disability support relies on a large workforce, and every employment relationship carries some risk of a personal grievance or discrimination complaint. Employment practices liability, often included in a management liability policy, can fund the defence and settlement of those claims. Check whether it responds to claims involving employees who are also volunteers, and what the sub-limit is.</p>

<h2>Getting the Right Cover</h2>
<p>Disability support insurance sits across care liability, cyber, motor, employment and governance cover, and each funding contract can add its own requirements. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Ministry of Social Development, Transition of Disability Support Services to MSD; Health and Disability Commissioner, Formal investigations; Office of the Privacy Commissioner, Privacy breaches. Checked 15 October 2026.</em></p>
`,
  },
  {
    slug: 'community-event-insurance-nz',
    title: 'Event Insurance for NZ Charities and Community Groups',
    excerpt: 'Running a charity gala, community market, sports tournament, or fundraising event? Here is everything you need to know about event insurance in New Zealand.',
    date: '2026-05-03',
    author: 'The CharityInsurance Crew',
    readTime: '6 min read',
    category: 'Insurance Basics',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Fundraising galas, community markets, sports tournaments, school fairs, charity runs, and cultural festivals are central to how New Zealand charities and community groups generate income, build community, and fulfil their charitable purposes. But each event creates real liability exposure — and many organisations discover too late that their standard charity policy doesn't automatically cover every event they run.</p>

<h2>Does Your Existing Policy Cover Events?</h2>
<p>Whether your existing charity or not-for-profit insurance covers a specific event depends on several factors. The key questions to ask your broker before any significant event are:</p>
<ul>
<li>Is the event at your usual premises, or at an external venue?</li>
<li>Does the event involve activities not normally listed on your policy?</li>
<li>What is the maximum attendance expected?</li>
<li>Will you be serving food or alcohol?</li>
<li>Will there be third-party contractors, performers, or vendors?</li>
<li>Does the event involve temporary structures, amusement rides, or elevated platforms?</li>
<li>Is there significant financial commitment (deposits, venue hire, entertainment fees) that would be irrecoverable if the event is cancelled?</li>
</ul>
<p>If the answer to any of these is yes, or if you're uncertain, speak to your broker before the event — not after something goes wrong.</p>

<h2>Event Public Liability: The Essential Cover</h2>
<p>Public liability insurance is the core cover for any community event. It responds if a member of the public is injured or has their property damaged as a result of your event. Common event liability claims include:</p>
<ul>
<li>A visitor trips and falls on a slippery surface or temporary structure</li>
<li>A vendor's equipment causes injury to a bystander</li>
<li>A flying ball or projectile damages a spectator's property</li>
<li>A temporary structure (stage, marquee, fencing) fails and injures people</li>
<li>A child is injured in an activity run by your organisation</li>
</ul>
<p>Most charity and NFP public liability policies include coverage for events at the organisation's usual premises and for events that fall within the organisation's normal activities. However, events at external venues, unusually large events, or events involving non-standard activities may require specific endorsement or a standalone event policy.</p>

<h2>Food at Events: Product Liability</h2>
<p>If your event involves food service — whether homemade goods at a bake stall, a barbecue lunch, or catered meals — product liability cover is essential. Standard public liability policies often exclude food product liability unless specifically endorsed. If a person becomes ill from food served at your event, a claim can arise regardless of whether the food was prepared by your volunteers or purchased from an external supplier and redistributed.</p>
<p>Check your policy explicitly for food product liability coverage before any event involving food service. If it's not there, ask your broker to add it.</p>

<h2>Alcohol at Events: The Liquor Licence Consideration</h2>
<p>Events serving alcohol require a liquor licence in New Zealand, and insurers will want to know if alcohol is being served at an event. Some liability policies have endorsements or exclusions relating to alcohol service. Confirm with your broker that your event liability cover applies where alcohol is served, and ensure you are compliant with licence conditions — both from a legal and insurance perspective.</p>

<h2>Temporary Structures: Get It in Writing</h2>
<p>Temporary structures — marquees, stages, scaffolding, audience barriers, carnival rides — create specific liability and property insurance considerations. If a third-party contractor is providing these structures, ensure they have their own public liability insurance and obtain their certificate of insurance before the event. If your organisation is responsible for the structure's safety, ensure your event liability cover specifically includes temporary structure liability.</p>

<h2>Event Cancellation Insurance</h2>
<p>For events with significant financial commitments — a formal fundraising gala with a venue deposit, entertainment fees, catering costs, and marketing spend — event cancellation insurance is worth serious consideration. If the event cannot proceed due to extreme weather, venue damage, key performer cancellation, or other unforeseen events, event cancellation insurance reimburses your irrecoverable costs.</p>
<p>This is particularly important for events that generate significant revenue for your organisation. Losing both the event income and the sunk costs of event preparation can be financially devastating for a small charity. Event cancellation insurance mitigates this risk.</p>

<h2>Venue Requirements</h2>
<p>Many external venues require event organisers to provide a certificate of insurance showing minimum public liability cover — typically $1M, $2M, or $5M — before they will confirm the booking. Your broker can issue this certificate quickly once appropriate cover is in place. For recurring events, it's worth maintaining a file of venue insurance requirements so you can confirm cover is adequate before booking.</p>

<h2>How to Ensure You're Covered</h2>
<p>The single most important step is to contact your broker before any significant event — not after. Give them the event details: venue, expected attendance, activities, food and alcohol service, contractors involved, and any significant financial commitments. A good broker will confirm whether your existing policy covers the event, identify any gaps, and arrange additional cover if needed. This conversation typically takes less than 15 minutes and can save significant financial and legal headache.</p>
<p>If your organisation doesn't have a specialist NFP broker, <a href="/contact/">CharityInsurance.co.nz can match you with one</a> — free, no obligation, within one business day.</p>
    `,
  },
  {
    slug: 'incorporated-societies-re-registration-what-happened',
    title: "The Re-registration Deadline Has Passed: What Now?",
    excerpt: "Societies that did not reregister under the Incorporated Societies Act 2022 by 5 April 2026 have been removed from the register. What that means, how restoration works before 6 April 2032, and the insurance questions to ask.",
    date: "2026-10-10",
    author: "The CharityInsurance Crew",
    readTime: "6 min read",
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>The reregistration deadline under the Incorporated Societies Act 2022 passed on 5 April 2026. Sports clubs, hobby groups, professional bodies and community organisations registered under the 1908 Act had two years and six months to reregister, and the transition period is now over. For societies that missed it, the questions are what has happened to them, whether they can come back, and what it means for the people who run them.</p>

<h2>What Happened to Societies That Did Not Reregister</h2>
<p>The Companies Office's guidance on <a href="https://is-register.companiesoffice.govt.nz/help-centre/getting-started/how-recent-law-changes-affect-incorporated-societies/" target="_blank" rel="noopener noreferrer">how recent law changes affect incorporated societies</a> is direct: "Any society that did not reregister by 5 April 2026 has been removed from the Incorporated Societies Register." According to that guidance, a removed society no longer legally exists. The practical consequences it lists include:</p>
<ul>
<li>losing access to bank accounts and potentially needing a new IRD number</li>
<li>assets being distributed as the Registrar directs</li>
<li>members potentially becoming personally liable for the society's debts, obligations or leases</li>
<li>the society being unable to sign new contracts in its name</li>
<li>the society's name no longer being protected, so another group could register it</li>
</ul>
<p>Societies that were already in liquidation under the 1908 Act before 5 April 2026 remain under that Act, and their liquidators must still file the required reports.</p>

<h2>Restoration Is Available Until 2032</h2>
<p>A removed society can apply to be restored. The Companies Office page on <a href="https://is-register.companiesoffice.govt.nz/help-centre/restoring-an-incorporated-society-to-the-register/1908-act-societies/" target="_blank" rel="noopener noreferrer">restoring a 1908 Act society</a> says anyone who was an officer or member when the society was removed can apply, and that applications must be made before 6 April 2032. The fee is $177.78 plus GST.</p>
<p>To be restored, the society needs at least 10 members, a constitution that complies with the 2022 Act, a registered office with a full physical address, at least three officers, most of whom must be members, evidence that it was operating when it was removed, and its latest financial statements if they have not already been filed. Once an application is accepted, a public notice is published and there is a 20 working day objection period. If there are no objections, the society is generally restored the next working day, and it must then meet the 2022 Act's ongoing requirements. Societies registered with Charities Services file their annual return with Charities Services rather than the Companies Office.</p>

<h2>The Exposure for Members and Officers</h2>
<p>The period between removal and restoration is when the people involved are most exposed. A group that keeps operating after removal is no longer acting through a legal entity. The Companies Office warns that members may become personally liable for the society's debts, obligations or leases, and any new arrangements made in the society's name sit on uncertain ground.</p>
<p>Insurance needs attention in the same period. An association liability or trustee liability policy names the society as the insured entity. If that entity has been removed from the register, ask your insurer or adviser in writing how the policy responds to claims against the individuals involved, both for decisions made before removal and for anything done since. Public liability, property and volunteer accident policies should be checked in the same way, because each of them assumes the policyholder exists.</p>

<h2>If the Society Should Not Continue</h2>
<p>Not every removed society needs to be restored. If the group has stopped operating, the remaining questions are what happens to any assets and how to deal with obligations such as leases. Removal is not a substitute for dealing with those properly, and legal advice is worthwhile before assuming the matter is closed. If the society was also a registered charity, the Charities Services guidance on winding up and deregistration applies as well; our guide to <a href="/blog/closing-or-merging-a-charity-insurance-checklist/">closing or merging a charity</a> covers the insurance decisions involved, including run-off cover for former officers.</p>

<h2>For Societies That Did Reregister</h2>
<p>The 2022 Act sets out officer duties explicitly, which makes association liability cover more relevant than it was under the 1908 Act. If you reregistered with a new constitution, check that the policy's description of the insured entity and insured persons still matches it, and that the people the Act treats as officers are covered.</p>

<h2>Check Your Status</h2>
<p>The Incorporated Societies Register is searchable by name on the Companies Office website. If your society does not appear, or its status is anything other than registered, take advice promptly and keep the period of uncertainty as short as possible.</p>
<p>To review your cover after reregistration or restoration, <a href="/contact/">Get a Quote</a> and a Registered Financial Service Provider who works with not-for-profits will be in touch within one business day.</p>

<p><em>Sources: Companies Office, How recent law changes affect incorporated societies (updated April 2026) and Applying to restore a 1908 Act society to the register (updated April 2026). Checked 10 October 2026.</em></p>
`,
  },
  {
    slug: 'charities-amendment-act-2023-governance-review-deadline',
    title: "Governance Reviews After 5 October: What Charities Do Now",
    excerpt: "The first round of governance reviews under section 42G of the Charities Act 2005 fell due in October 2026. What the law requires, how to confirm the review to Charities Services, and what to do if your charity missed the date.",
    date: "2026-10-10",
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Registered charities have now passed the first milestone of a duty that will recur for as long as they stay on the register. Section 42G of the <a href="https://legislation.govt.nz/act/public/2005/39/en/2026-06-06.pdf" target="_blank" rel="noopener noreferrer">Charities Act 2005</a>, inserted by the Charities Amendment Act 2023 with effect from 5 October 2023, requires every charitable entity to review its governance procedures at least every three years. That is why the sector has been working towards 5 October 2026 as the date for the first round of reviews.</p>

<p>If your board completed its review in time, the job now is to record it properly and act on what it found. If it did not, the sensible course is to complete it promptly rather than wait for the annual return to raise the question.</p>

<h2>What the Law Requires</h2>
<p>Section 42G says a charitable entity must review its governance procedures, "whether those are set out in its rules or elsewhere", at least every three years. When doing so, it must consider whether those procedures are fit for purpose, whether they help the charity achieve its charitable purpose, and whether they help it comply with the Act.</p>
<p>The Act does not prescribe a format. Charities Services' guidance on <a href="https://www.charities.govt.nz/im-a-registered-charity/running-your-charity/governance-review-requirements" target="_blank" rel="noopener noreferrer">governance review requirements</a>, updated in September 2026, confirms that its checklist is optional and that charities "do not need to send us any other review records or supporting documents."</p>

<h2>Telling Charities Services</h2>
<p>The same guidance says charities must tell Charities Services when the review is complete, and that this can be done through the Annual Return or the Update details form. The charity confirms whether it has reviewed within the last three years, gives the completion date, and provides any amended rules.</p>
<p>Boards should treat that confirmation the way they treat an insurance proposal form. A date declared on the annual return should be backed by minutes recording the discussion, a note of what was examined, and a record of anything the board resolved to change. If the review is ever questioned, those records are the evidence that it actually happened.</p>

<h2>If Your Charity Missed the Date</h2>
<p>Charities Services' guidance does not set out what happens to a charity that has not completed its first review, so there is no published penalty to cite. What is clear is that the duty is ongoing and that the annual return asks about it. A charity that has not yet reviewed should schedule the review now, complete it, and confirm it through the Update details form or its next annual return, rather than leaving a gap on the record.</p>

<h2>Who Counts as an Officer</h2>
<p>A governance review is also a good moment to check who the Act treats as an officer. Under section 4, an officer includes anyone in a position to exercise significant influence over substantial decisions of the entity. For a trust that includes the trustees; for other entities it includes members of the board or governing body and others in a position to exercise that influence, such as a chief executive or treasurer. It also includes a person given powers to make decisions that would otherwise fall to the board, whether or not they hold a formal position.</p>
<p>Many trustee liability policies define the insured persons by reference to trustees, directors or committee members. If your organisation has a chief executive, treasurer or delegated decision-maker who meets the Act's definition, ask whether they are insured persons under your policy.</p>

<h2>Disqualification of Individual Officers</h2>
<p>Section 36C allows the Charities Registration Board to disqualify an officer for up to five years where the officer has engaged in serious wrongdoing in connection with the entity, or has failed significantly or persistently to meet their obligations under the Act or any other enactment. The notice must be published on a publicly accessible website, and a disqualified person cannot be an officer of any charitable entity while disqualified.</p>
<p>For individual trustees, that makes regulatory defence a practical concern. Trustee liability cover that includes costs of responding to a regulatory investigation, not just civil claims, is worth confirming at renewal.</p>

<h2>Insurance Gaps a Review Tends to Surface</h2>
<p>Governance reviews often prompt boards to look at insurance for the first time in years. Common questions include:</p>
<ul>
<li>whether the trustee liability limit still reflects the size and activities of the organisation</li>
<li>whether volunteers are protected beyond ACC, which pays weekly compensation only to people who were employees, self-employed or shareholder-employees when injured</li>
<li>whether events are covered by the annual public liability policy or need separate arrangements</li>
<li>whether the charity holds personal information that would justify cyber cover</li>
<li>whether advice-giving activities such as budgeting, counselling or advocacy need professional indemnity cover</li>
</ul>

<h2>Next Steps</h2>
<p>Record the review, confirm it to Charities Services, and put the next one in the governance calendar no later than three years from the completion date. Then take the findings to your insurance review, because the same decisions about officers, delegations and activities shape what your policies need to cover.</p>
<p>To have your cover checked against the outcome of your governance review, <a href="/contact/">Get a Quote</a> and a Registered Financial Service Provider who works with charities will be in touch within one business day.</p>

<p><em>Sources: Charities Act 2005, sections 4, 36C and 42G; Charities Services, Governance review requirements. Checked 10 October 2026.</em></p>
`,
  },
  {
    slug: 'budget-2026-charity-tax-changes-insurance-implications',
    title: "Budget 2026 Charity Tax Changes: What It Means for Cover",
    excerpt: "Inland Revenue's Budget 2026 information sheet lists ten tax changes for charities and not-for-profits, starting from April 2027. What they are, who they affect, and where insurance needs to keep pace.",
    date: "2026-10-10",
    author: "The CharityInsurance Crew",
    readTime: "6 min read",
    category: 'Industry News',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Budget 2026 included a package of tax changes for charities and not-for-profits. Inland Revenue's <a href="https://www.taxpolicy.ird.govt.nz/-/media/project/ir/tp/publications/2026/is-charities-not-for-profits.pdf?modified=20260528020135" target="_blank" rel="noopener noreferrer">information sheet on charities and not-for-profits</a> lists ten changes, with start dates running from April 2027 to the 2028–29 income year. None of them is an insurance change, but several affect income, administration and the way organisations engage volunteers, and those are the things an insurance programme has to fit around.</p>

<p>The information sheet notes that the proposals may change as the legislation moves through Parliament, so treat the details below as the policy as announced.</p>

<h2>The Ten Changes in Brief</h2>
<ul>
<li>A cap on donations eligible for the donation tax credit at the lower of $100,000 or the donor's taxable income, for donations made on or after 1 April 2027. The 33⅓% rate is retained.</li>
<li>Membership subscriptions and levies to remain non-taxable for taxable not-for-profits, maintaining the existing position, from 1 April 2027 for most taxpayers.</li>
<li>The effective tax-free threshold for smaller not-for-profits raised from $1,000 to $10,000, from the 2027–28 income year.</li>
<li>Taxable not-for-profits with income of $10,000 or less not required to file a return unless Inland Revenue asks, from the 2027–28 income year.</li>
<li>Financial institutions to report interest paid to customers exempt from resident withholding tax, from 1 April 2028.</li>
<li>Optional in-year donation tax credit refunds for people with reportable income such as salary and wages, from 1 April 2028.</li>
<li>An option for donors to transfer their donation tax credit refund to the charity, paid anonymously to the charity's nominated bank account, from 1 April 2028.</li>
<li>An option for not-for-profits to treat volunteer honoraria as salary or wages rather than schedular payments, from 1 April 2028.</li>
<li>Repeal of the income tax exemption for non-resident charities on income sourced here that is not business income, from 1 April 2028.</li>
<li>A requirement for trusts allocating income to tax-exempt beneficiaries to pay it in money within a specified period, or have it taxed at the trustee rate, from the 2028–29 income year.</li>
</ul>

<h2>Donation Income for Charities With Large Donors</h2>
<p>Inland Revenue's <a href="https://www.taxpolicy.ird.govt.nz/-/media/project/ir/tp/publications/2026/ris-changing-donation-tax-credit.pdf?modified=20260811213329" target="_blank" rel="noopener noreferrer">regulatory impact statement on the donation tax credit</a> estimates the cap affects about 350 donors, around 0.1% of claimants, but that those donors account for about 10% of all donations claimed. It rates the impact on donee organisations as unknown and notes that arts and similar charities may be most exposed to reduced high-value giving.</p>
<p>Most charities will see no change. For the minority that depend on a few very large gifts, income from April 2027 is less predictable, and income uncertainty is when boards are most tempted to trim insurance. The right response is to review sums insured and limits against actual exposure, not to cut cover by a flat percentage. A smaller reserve means less capacity to absorb an uninsured loss, not more.</p>

<h2>Smaller Organisations and the $10,000 Threshold</h2>
<p>Raising the effective tax-free threshold to $10,000 and removing the filing requirement below it will reduce compliance work for many small taxable not-for-profits, such as clubs and societies that are not registered charities. Less contact with Inland Revenue does not change their liability exposure. A club with modest income can still run events, hold a lease on a clubroom and rely on volunteers, so public liability and volunteer accident cover remain as relevant as before.</p>

<h2>Volunteer Honoraria</h2>
<p>The option to treat honoraria as salary or wages from April 2028 is intended to simplify volunteers' tax obligations and reduce PAYE and ACC compliance. Because the change touches PAYE and ACC compliance, organisations that pay honoraria should take advice before adopting it, and confirm that their volunteer personal accident policy still describes the people who receive honoraria correctly.</p>

<h2>Receipts and Refund Transfers</h2>
<p>From 1 April 2028, donors would be able to transfer refunds to the charity through myIR, and refunds would be claimed through receipt upload. Charities should make sure their receipts meet Inland Revenue's requirements and that a nominated bank account is in place. Our guide to <a href="/blog/donation-receipts-donee-status-budget-2026/">donation receipts and donee status</a> covers the detail, including the controls that matter for fidelity cover.</p>

<h2>Reviewing Cover in Light of the Changes</h2>
<p>The Budget 2026 package is a good prompt for a review because it changes the financial picture many organisations will be working with over the next two years. A specialist will ask about current income, assets and activities and make sure limits reflect where the organisation actually is. To arrange that, <a href="/contact/">Get a Quote</a> and a Registered Financial Service Provider who works with not-for-profits will be in touch within one business day.</p>

<p><em>Sources: Inland Revenue Tax Policy, Budget 2026 charities and not-for-profits information sheet and regulatory impact statement on the donation tax credit (12 May 2026). Checked 10 October 2026.</em></p>
`,
  },
  {
    slug: 'expanded-officer-definition-trustee-liability',
    title: 'Who Is an \'Officer\' Now? The Change That Matters',
    excerpt: 'The Charities Amendment Act 2023 expanded the definition of "officer" to cover anyone with significant influence over management — not just named trustees. Many charities don\'t realise their senior staff and key volunteers may now be personally exposed.',
    date: '2026-08-07',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>When a charity's trustees sit down to review their D&O or Trustee Liability insurance, they usually think about the named board members around the table. Under the Charities Amendment Act 2023, that mental model is no longer adequate. The expanded definition of "officer" means that personal governance liability in the charity sector now reaches further than most organisations have planned for.</p>

<h2>The Old Definition and the New One</h2>
<p>Before the Charities Amendment Act 2023, the concept of "officer" in the charitable sector context was broadly understood to mean formally appointed trustees, board members, or committee members — the people whose names appear on the charity's governance register and who are formally accountable to Charities Services.</p>
<p>The 2023 Amendment expanded this. Under the new framework, an officer includes any person who has, or who regularly exercises, significant influence over the management or administration of a charity. The key word is "regularly exercises." This is a functional test, not a formal one — it turns on what a person actually does, not what their title says.</p>

<h2>Who Might Now Be an "Officer"?</h2>
<p>The expanded definition is broad enough to potentially capture a range of people in a charity who would not traditionally have thought of themselves as carrying governance liability. Consider these scenarios:</p>
<p>A chief executive or executive director who makes operational decisions with significant financial or programme implications without routinely referring them to the board. The formal governance structure says the board is in charge — but in practice, the CEO exercises significant management influence.</p>
<p>A long-serving programme manager who has accumulated de facto authority over a significant part of the charity's operations. Their decisions affect staff, beneficiaries, and expenditure. They are never formally consulted as a governance matter — but functionally they exercise significant management influence.</p>
<p>A trusted patron, advisor, or founder who, while not formally on the board, is regularly consulted before major decisions are made and whose views effectively determine those decisions. Their influence is informal but significant.</p>
<p>In each case, the question is whether that person "regularly exercises significant influence over the management or administration" of the charity. If the answer is yes, they may be an officer under the Act — with the duty and liability consequences that come with it.</p>

<h2>What Officer Status Means for Liability</h2>
<p>Officers of registered charities carry duties under the Charities Act 2005 as amended. These include duties of good faith, duties to act within the charity's purposes, and duties relating to financial management and compliance. Breach of these duties can result in:</p>
<ul>
<li>Personal liability for losses caused to the charity</li>
<li>Regulatory action by Charities Services, including disqualification from acting as an officer</li>
<li>Investigation and potential prosecution in serious cases</li>
<li>Civil claims from donors, beneficiaries, or creditors of the charity</li>
</ul>
<p>The Charities Amendment Act 2023 specifically introduced the power to disqualify individual officers without deregistering the charity — a targeted enforcement tool that makes individual officer accountability a real and practical consideration, not a theoretical one.</p>

<h2>The Insurance Gap: Are Your New "Officers" Actually Covered?</h2>
<p>This is the critical question. Most Trustee Liability (D&O) policies for charities are structured around named insured persons — typically the formally appointed trustees or board members. The policy schedule lists who is covered: "all present, past, and future directors, trustees, and officers of the organisation." In practice, these schedules are written with the traditional understanding of "officer" in mind.</p>
<p>Whether the newly expanded definition of officer — the functional test that reaches to senior staff, key volunteers, and influential advisors — is captured within your existing policy wording is a question that deserves a direct conversation with your broker. Some policy wordings will capture the broader definition; others may not without endorsement.</p>
<p>There is also an employment liability dimension. Senior staff who are now arguably officers face both governance liability (the Charities Act officer duty) and employment liability (their employment relationship with the charity). These are different risks that may require different covers. If a senior manager is now an officer for Charities Act purposes, does the charity's D&O policy respond to a claim against them in that capacity — or is that claim treated as an employment matter under employers liability? The interaction between these policies is worth examining carefully.</p>

<h2>A Practical Checklist for Charities</h2>
<p>Given the expanded officer definition, we recommend working through the following with your broker:</p>
<ul>
<li>Map the people in your organisation who exercise significant management influence — not just formal trustees</li>
<li>Review your D&O policy wording for the definition of "insured persons" and whether it captures the functional officer test</li>
<li>Check whether your policy covers regulatory investigation costs under the Charities Act — not just civil litigation</li>
<li>Consider whether your policy limit is adequate to protect all potentially exposed individuals, including senior staff</li>
<li>Ensure that newly identified "officers" are aware of their potential status and the responsibilities it carries</li>
</ul>
<p>Governance is not just a board-level responsibility. For many charities, the expanded officer definition makes it a whole-of-leadership responsibility — and insurance programmes need to reflect that.</p>
<p>To discuss your organisation's cover and whether all your officers are protected, <a href="/contact/">get a quote</a> from one of our specialist charity insurance brokers.</p>
    `,
  },
  {
    slug: 'charity-funding-pressure-2026-insurance-implications',
    title: 'Funding Pressure in 2026: Don\'t Cut the Wrong Costs',
    excerpt: 'Charities across the sector are under financial pressure in 2026 — from government contract reviews to cost-of-living donation declines. When budgets tighten, insurance is often cut first. It shouldn\'t be.',
    date: '2026-08-07',
    author: 'Sarah H.',
    readTime: '7 min read',
    category: 'Insurance Basics',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>The funding environment for community organisations in 2026 is genuinely difficult. Government contract reviews have resulted in funding reductions or non-renewals for some providers. Cost-of-living pressures have reduced discretionary charitable giving in many communities. Grant competition has intensified as more organisations compete for a pool that hasn't grown commensurately with sector need. Boards and executives across the sector are making hard decisions about where to find savings.</p>
<p>Insurance appears on those spreadsheets as a discretionary cost. It shouldn't be cut — and here is why.</p>

<h2>The Financial Logic of Insurance Under Pressure</h2>
<p>When an organisation's financial reserves are strong, an uninsured loss — a significant public liability claim, a trustee liability action, a cyber breach — is painful but survivable. The organisation can draw on reserves, renegotiate cash flow, or find short-term funding to manage the cost.</p>
<p>When an organisation is already financially constrained — running lean reserves, managing cash flow carefully, dependent on specific grant tranches — the same uninsured loss can be existential. There is no buffer. A $50,000 uninsured legal defence cost or a $100,000 uninsured cyber breach response lands on an organisation that cannot absorb it.</p>
<p>This is precisely backwards from the intuition that drives insurance cuts during financial pressure. The less financial resilience your organisation has, the more important insurance becomes — not less. Insurance exists to replace the financial buffer your reserves no longer provide.</p>

<h2>Three Consequences of Cutting Insurance During Funding Pressure</h2>
<p>The pattern of consequences when charities reduce or eliminate cover follows a predictable sequence.</p>
<p>The first consequence is claims left unfunded. A public liability claim from a community event, a personal grievance from a departing staff member, or a property loss from a fire or flood arrives without warning. An uninsured organisation must fund the response from operating budgets or reserves — resources that were already under pressure before the claim arrived. What was a manageable cost with insurance becomes a crisis without it.</p>
<p>The second consequence is trustees personally exposed. When an organisation cannot fund a governance-related legal claim — a Charities Services investigation, a dispute with a major funder, or an employment action directed at the board — the individuals serving as trustees face the prospect of personal financial exposure. Trustee Liability (D&O) insurance is not a luxury; it is the protection that allows people to volunteer their governance skills without risking their personal assets. Remove it, and you risk losing the trustees you most need in difficult times.</p>
<p>The third consequence is volunteers unprotected. Volunteer Personal Accident insurance — often one of the most affordable covers in the package — provides the supplement to ACC that makes a real financial difference when a skilled volunteer is injured and unable to work. Charities that cut this cover in the name of budget savings may find that their most committed volunteers quietly reduce their involvement when they understand the financial risk they are carrying.</p>

<h2>Right-Sizing Is Not the Same as Removing</h2>
<p>When budget pressure is real, the right response to insurance costs is not elimination — it is right-sizing. There is a meaningful difference between removing cover you genuinely need and right-sizing cover that has grown beyond your current risk profile.</p>
<p>Right-sizing might look like reviewing whether your public liability limit needs to be $10M or whether $5M is adequate for your current activity level. Or confirming that a property item you no longer own has been removed from your policy. Or reassessing whether a professional indemnity limit of $2M is appropriate given the scale of your advice-giving activities.</p>
<p>What right-sizing should never look like: removing Trustee Liability cover because it seems unlikely anyone will sue the board; dropping Volunteer Personal Accident insurance because ACC seems to cover everything; or reducing property cover below replacement cost because the premium is more affordable at a lower sum insured.</p>

<h2>Have the Conversation with Your Broker</h2>
<p>A specialist charity insurance broker, properly briefed on your organisation's financial position and risk profile, can help you identify where genuine savings exist without creating dangerous gaps. They have visibility across the sector — they know what comparable organisations carry, what underwriters are offering, and where there is room to negotiate without sacrificing protection.</p>
<p>If you have not had that conversation this year, now is the time. Come to the meeting with your current policy schedule, your annual accounts, and an honest assessment of your current activities and assets. Leave with a cover programme that is appropriately sized for your organisation's actual position — not the position it was in three years ago, and not the stripped-back minimum that looks affordable until something goes wrong.</p>
<p>To discuss right-sizing your organisation's cover, <a href="/contact/">get a quote</a> from one of our specialist charity insurance brokers.</p>
    `,
  },
  {
    slug: 'ai-risk-nz-charities-insurance-gaps',
    title: 'AI Tools and Charity Insurance: The Gap Nobody Talks About',
    excerpt: 'Charities are adopting AI tools for grant writing, communications, and data analysis — but most standard insurance policies don\'t cover AI-related risks. Here is what to check.',
    date: '2026-08-07',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Cyber & Privacy',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Walk into almost any not-for-profit office in 2026 and you will find AI tools in use somewhere. Fundraising teams use them to draft grant applications. Communications staff use them to generate newsletter content and social media posts. Finance teams use them to summarise reports and analyse data. Volunteer coordinators use them to schedule and correspond. The adoption is fast, largely informal, and almost entirely uninsured.</p>
<p>In August 2026, not-for-profit.org.nz published AI risk assessment guidance specifically for community organisations — the first sector-specific guidance of its kind in New Zealand. It identified three categories of AI risk that most charities have not considered: data protection, advice reliability, and accountability gaps. Each of these maps to a potential insurance shortfall.</p>

<h2>The Data Protection Gap</h2>
<p>When a staff member enters donor data, beneficiary information, or organisational financial details into an AI tool — whether a general-purpose large language model or a specialist productivity tool — that data leaves the organisation's systems and enters the AI provider's environment. What happens to it there depends entirely on the provider's terms of service, which most users do not read in full.</p>
<p>Under the Privacy Act 2020, the charity remains responsible for the personal information it holds, regardless of what third-party tool it shares that information with. If a beneficiary's name, address, or health information is entered into an AI tool and subsequently exposed through a breach of that tool's systems, the charity is the responsible organisation for notification and regulatory purposes — even though the breach occurred in a system it does not control.</p>
<p>Standard cyber insurance policies written in the last three to five years may not clearly address this scenario. The policy was designed around a breach of the organisation's own systems. A breach occurring through a third-party AI tool used by the organisation's staff sits in a grey area that some policy wordings do not resolve clearly. Ask your broker to review your policy specifically for this scenario.</p>

<h2>The Grant Writing and Advice Reliability Gap</h2>
<p>AI-generated grant applications are increasingly common in the not-for-profit sector. They are faster to produce, often better structured, and — when a human reviews and refines them — frequently competitive. But they carry a risk that paper-based applications did not: the risk of AI-generated inaccuracy.</p>
<p>If an AI tool drafts a grant application that contains an inaccurate representation of the charity's activities, outcomes, or financial position — and the error is not caught before submission — the organisation may be in a position of having made a misrepresentation to a funder. Depending on the nature of the misrepresentation and the funder's terms, this could result in a grant recovery demand, a contractual dispute, or in extreme cases an allegation of fraud.</p>
<p>Professional indemnity insurance typically covers claims arising from negligent misrepresentation in the provision of professional services. Whether the submission of a grant application drafted with AI assistance falls within this cover depends on the policy wording and the circumstances. It is not a settled question, and it is one worth raising with your broker — particularly if your organisation relies heavily on grant income and uses AI tools in the application process.</p>

<h2>The Service User Advice Gap</h2>
<p>Some charities are using AI tools to assist in the delivery of services to beneficiaries and service users. A budgeting service might use an AI tool to generate initial budget summaries. A community legal service might use AI to draft plain-language explanations of entitlements. A mental health support service might use AI to generate resource suggestions for callers.</p>
<p>In each of these cases, an AI-generated output is being used as input to advice or support provided to a person who may rely on it. If that advice is wrong — if the AI tool produces an inaccurate summary of a legal entitlement, a miscalculated budget, or an inappropriate resource referral — and the service user suffers harm as a result, the question is whether the charity's professional indemnity policy responds.</p>
<p>Professional indemnity policies are written to cover claims arising from negligent acts, errors, or omissions by the insured in the provision of professional services. AI-generated advice used in service delivery sits at the intersection of the insured's professional activity and a third-party tool's output. Whether the policy responds, and to what extent, is not always clear — and the answer may matter significantly for organisations that are increasingly integrating AI into their service delivery.</p>

<h2>What Charities Should Do Now</h2>
<p>AI risk in the charity sector is not hypothetical. It is already present wherever AI tools are in use — which, by 2026, is most organisations. The response is not to ban AI tools; they provide genuine productivity and capability benefits for resource-constrained organisations. The response is to understand the risk and ensure insurance reflects it.</p>
<p>Three practical steps for any charity using AI tools:</p>
<ul>
<li>Audit which AI tools your staff use and what types of data they process — donor information, beneficiary records, financial data, service user communications</li>
<li>Review your privacy policy and data handling procedures to ensure they address AI tool use, as required by the Privacy Act 2020</li>
<li>Discuss your AI tool use with your insurance broker at your next renewal and ask specifically whether your cyber, professional indemnity, and public liability policies respond to AI-related claims</li>
</ul>
<p>The not-for-profit.org.nz guidance published in August 2026 provides a starting framework for AI risk assessment. Using it as a prompt for an insurance review conversation is a practical and timely step for any charity that has adopted AI tools without formally considering the risk implications.</p>

<h2>The Broader Picture</h2>
<p>AI risk is one dimension of a broader pattern: technology adoption outpacing insurance. Cloud storage, mobile payment platforms, social media fundraising, and now AI tools have all created new risk categories that policy wordings have not always kept pace with. A specialist charity insurance broker who keeps up with the evolving risk landscape — including the guidance being developed by sector bodies and regulators — is the right partner for organisations navigating this territory.</p>
<p>To discuss your organisation's cover and AI-related risk gaps, <a href="/contact/">get a quote</a> from one of our specialist charity insurance brokers.</p>
    `,
  },
  {
    slug: 'accumulated-funds-reporting-charity-reserves',
    title: 'Accumulated Funds Reporting and Your Reserves Strategy',
    excerpt: 'Charities with operating expenses above $140,000 now have to explain why they hold accumulated funds. That scrutiny changes how boards should think about reserves \u2014 and about insurance.',
    date: '2026-08-15',
    author: 'Sarah H.',
    readTime: '8 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>One of the quieter changes to come out of the Charities Amendment Act 2023 has turned out to be one of the most consequential for boards. Charities Services now asks charities with annual operating expenditure above $140,000 to explain, in their annual return, the reasons they hold accumulated funds \u2014 the cash, investments, and other resources carried forward rather than spent on charitable activity in the year they were received.</p>
<p>The policy intent behind the change was transparency. Successive reviews of the sector had raised questions about organisations sitting on substantial reserves while public funding and donor generosity continued to flow in, and the Government response was to require an explanation rather than a cap. No charity is being told how much it may hold. It is simply being asked to say why.</p>
<p>In practice, that question has pushed reserves policy onto board agendas at organisations that had never formally written one. And it has surfaced an uncomfortable overlap between two things boards tend to treat separately: the reserves they hold against future shocks, and the insurance they hold against the same shocks.</p>

<h2>Why Reserves and Insurance Are the Same Conversation</h2>
<p>Most reserves policies, when they exist at all, justify the balance in broadly similar terms. The organisation holds funds to cover a period of operating costs if income stops. It holds funds against a major building repair. It holds funds against a legal dispute, a contract loss, or an unforeseen liability. Those are risk justifications, and every one of them describes a risk that could also be transferred to an insurer.</p>
<p>That does not mean insurance replaces reserves. It means the two need to be planned together. A charity that holds $400,000 in reserves partly to cover the possibility of a serious liability claim, while also carrying a $10 million public liability policy, is holding capital against a risk it has already transferred. Conversely, a charity that has trimmed its reserves to fund frontline delivery while carrying no trustee liability cover has neither the transfer nor the buffer.</p>
<p>When a board is asked to explain accumulated funds in an annual return, the most defensible answer is one that shows the reasoning has been done. Reserves are held for identified purposes; risks that can be economically transferred have been transferred; and the balance reflects what remains after that analysis. That is a stronger position than a generic statement about prudence.</p>

<h2>What Charities Services Is Actually Asking For</h2>
<p>The annual return question is not an audit. It asks the organisation to describe the reasons for the funds it holds, and boards can answer in their own words. Typical justifications that stand up well include committed but unspent grant funding, an approved capital project with a defined timeline, a stated operating reserve expressed as a number of months of expenditure, an endowment or bequest with donor-imposed restrictions, and provisions against known contingent liabilities.</p>
<p>Answers that read as weaker are those that describe no purpose at all, or that simply record the balance without explaining it. The risk is not a penalty \u2014 it is that a charity that cannot explain its reserves to the regulator will find it equally hard to explain them to a major funder, a philanthropic trust, or a journalist. Funders increasingly read the Charities Register before they read an application.</p>

<h2>The October 2026 Governance Review Sits Alongside This</h2>
<p>Charities also have a statutory duty to review their governance procedures before 5 October 2026, and at least every three years thereafter. The review means formally assessing whether the organisation\u2019s governance documents remain fit for purpose and changing them if they do not.</p>
<p>For most boards, that review is already scheduled or under way. It is the natural place to deal with the reserves question too. A governance review that covers the rules or trust deed, delegations, conflict of interest processes, and financial controls can reasonably extend to a reserves policy and an insurance schedule, because all of them describe how the organisation manages risk to its charitable purpose.</p>
<p>Boards that treat the two exercises separately tend to do the governance review as a compliance task and the insurance renewal as a procurement task, and the connection between them never gets made. Boards that combine them come out with a document that explains, in one place, what the organisation is exposed to and how each exposure is managed \u2014 through controls, through reserves, or through insurance.</p>

<h2>Where Cover Reduces the Reserves You Need to Hold</h2>
<p>Several covers commonly carried by community organisations map directly onto the reasons charities give for holding funds.</p>
<p>Trustee liability, sometimes written as Directors and Officers or Trustees and Officers cover, responds to claims against individual board members arising from governance decisions, and typically funds legal defence costs from the point a claim or investigation is notified. Boards that have set aside reserves against the possibility of a governance dispute are, in effect, self-insuring a risk the market prices in the low thousands of dollars a year.</p>
<p>Material damage and business interruption cover addresses the building repair scenario. A charity holding reserves against the cost of repairing its premises after a fire or a storm should first confirm that its sum insured reflects current replacement cost, including compliance upgrades and demolition. Where cover is adequate, the reserve required against that scenario is the excess, not the repair bill.</p>
<p>Crime or fidelity cover addresses internal theft, which Charities Services has identified as a real and recurring problem in the sector. Employers liability and statutory liability address employment and regulatory exposures respectively. Cyber cover addresses breach response and notification costs under the Privacy Act 2020.</p>
<p>None of these removes the case for reserves entirely. Insurance has excesses, sub-limits, and exclusions, and there are always uninsurable risks \u2014 the loss of a major contract being the most obvious. But a reserves figure that has been set with an accurate picture of what is already insured is both smaller and easier to defend.</p>

<h2>A Practical Sequence for Boards</h2>
<p>The work is not complicated, but it does need to happen in order. Start by listing the risks the organisation would genuinely struggle to absorb, with a rough figure attached to each. Then map the current insurance programme against that list and mark which exposures are transferred, which are partly transferred, and which sit entirely with the organisation. Set the reserves target against what remains, and write down the reasoning.</p>
<p>That document does three jobs at once. It answers the accumulated funds question in the annual return. It forms part of the governance review required before October 2026. And it gives your broker a far better brief than a request to renew last year\u2019s policy, because it tells them which exposures the board actually cares about.</p>
<p>If your board is working through its governance review this year and wants the insurance side of that picture properly assessed, <a href="/contact/">get a quote</a> from one of our specialist charity insurance brokers.</p>
    `,
  },
  {
    slug: 'charity-fraud-fidelity-cover-nz',
    title: 'Fraud in the Charitable Sector: The Cover Most Miss',
    excerpt: 'Charities Services has uncovered frauds costing the sector hundreds of thousands of dollars. Crime and fidelity cover is one of the cheapest policies available \u2014 and one of the least often bought.',
    date: '2026-08-15',
    author: 'The CharityInsurance Crew',
    readTime: '8 min read',
    category: 'Risk Management',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Charities Services has published its own account of what it finds when it investigates the sector, and it makes for sobering reading. Its investigations have uncovered examples of significant fraud resulting in the loss of hundreds of thousands of dollars to the charitable sector \u2014 money donated, granted, or raised for charitable purposes that never reached the people it was intended for.</p>
<p>The uncomfortable part is that these are the cases that were found. Fraud in small organisations is frequently discovered by accident: a treasurer goes on leave and someone else opens the bank statements, an auditor asks a question nobody had asked before, a supplier calls about an invoice that does not match anything in the ledger. The cases that surface are unlikely to be the whole picture.</p>

<h2>Why Community Organisations Are Exposed</h2>
<p>The conditions that make charities vulnerable are the same conditions that make them work. Small teams operate on trust because trust is cheaper than process. One volunteer or part-time staff member often holds the finance function entirely \u2014 raising invoices, approving payments, reconciling the bank account, and preparing the reports the board reviews. Segregation of duties, the single most effective control against internal fraud, is difficult to achieve when there are three people in the office and one of them is the person you are trying to segregate.</p>
<p>Longevity compounds it. The treasurer who has served the club faithfully for fifteen years is the person nobody questions, and is also the person with the longest uninterrupted access to the accounts. Boards rotate; the finance volunteer often does not.</p>
<p>Cash-handling activities add another layer. Raffles, door sales, sausage sizzles, collection buckets, op shop tills, and event gate takings all generate cash that exists in no system until someone records it. The gap between money received and money banked is where a meaningful share of sector losses occur, and it is close to invisible after the fact.</p>

<h2>The External Threat Has Changed Shape</h2>
<p>Internal fraud is only half the problem. CERT NZ has received more than 10,000 cyber security reports in a year covering phishing, scams, unauthorised access to email and bank accounts, denial of service attempts, ransomware, and compromised websites. Charities appear in that data both as targets and as brands being impersonated.</p>
<p>Fake charity scams follow disasters with grim reliability. After major events in New Zealand, CERT NZ has warned about emails circulating with links to fake banking logins or fraudulent accounts set up to intercept donations intended for legitimate appeals. The damage to the genuine charity is real even though no money left its own accounts: donors who gave to a fake page believe they gave to you, and the reputational cleanup falls on the organisation whose name was used.</p>
<p>Invoice redirection is the variant that hits charities hardest financially. An attacker gains access to an email account \u2014 often through a reused password on a volunteer\u2019s personal address \u2014 watches the correspondence, and sends a plausible request to change bank account details on a genuine invoice or a supplier payment. The payment is authorised by someone acting in good faith on what looks like an ordinary email. Because the organisation authorised the transfer itself, recovery from the bank is difficult and often impossible.</p>

<h2>What Crime and Fidelity Cover Actually Does</h2>
<p>Crime cover, also written as fidelity guarantee, responds to the direct financial loss an organisation suffers from dishonest acts. In a well-structured policy for a not-for-profit, that typically extends to theft of money, securities, or property by employees, volunteers, or committee members; forgery and alteration of cheques or payment instructions; loss of funds through fraudulent electronic transfer; and, in broader wordings, social engineering losses where a staff member was deceived into making a payment.</p>
<p>Good policies also fund the work that follows the loss. Investigation and forensic accounting costs are frequently the larger number in a small organisation\u2019s claim, because establishing what happened over several years of transactions is expensive and the organisation cannot begin recovery, reporting, or insurance claims without it.</p>
<p>Two limitations matter. Cover generally responds to the direct loss of funds, not to consequential effects such as lost grant income or the cost of rebuilding donor confidence. And insurers expect a baseline of controls; a policy is not a substitute for dual authorisation on payments, and an application that overstates the controls in place creates a disclosure problem at claim time.</p>

<h2>Crime Cover Is Not Cyber Cover, and Neither Is D&O</h2>
<p>This is where most organisations discover a gap. A cyber policy responds to a breach of systems and data \u2014 forensic response, notification obligations under the Privacy Act 2020, restoration of systems, and often extortion. It is not primarily designed to reimburse money stolen from a bank account. A trustee liability policy responds to claims against individuals arising from governance decisions; it does not restore funds taken by an employee.</p>
<p>An invoice redirection fraud can sit at the intersection of all three: an email account was compromised, a payment was authorised, and the board may face questions about oversight. Whether any of your policies responds \u2014 and which one \u2014 depends on how the wordings interact. That question is worth asking your broker explicitly rather than assuming the package covers it.</p>

<h2>The Controls Worth Having Regardless</h2>
<p>Insurers price crime cover partly on controls, so the same steps that reduce risk also reduce premium. Dual authorisation on every payment above a modest threshold, with no exceptions for the chief executive or the treasurer, is the single most valuable control. Bank account changes for any supplier should be verified by a phone call to a number already on file, never to a number supplied in the email requesting the change. Someone other than the person who prepares the accounts should review bank statements each month. Two people should count and sign for cash at every event. Access to banking systems should be reviewed whenever anyone leaves a role.</p>
<p>None of these require a finance team. They require a board willing to say that trust in individuals and process discipline are separate things, and that having controls is not an accusation against anyone.</p>

<h2>The Cost Comparison</h2>
<p>Crime and fidelity cover is typically among the least expensive lines in a not-for-profit insurance package, particularly when written as part of a combined management liability policy rather than purchased standalone. Set that against the scale of losses Charities Services has documented in its investigations, and the case is straightforward. For most small and mid-sized organisations, a single modest fraud would exceed several decades of premium.</p>
<p>If your organisation handles cash, holds grant funds, or processes supplier payments without a formal dual-authorisation rule, this is a conversation worth having before your next renewal. To review your crime and fidelity exposure, <a href="/contact/">get a quote</a> from one of our specialist charity insurance brokers.</p>
    `,
  },
  {
    slug: 'qr-code-scams-charity-cyber-cover',
    title: 'QR Code Scams and Your Charity\'s Cyber Cover',
    excerpt: 'The National Cyber Security Centre\'s latest quarterly report shows fewer dollars lost but more incidents serious enough to need specialist help — and a rise in QR code and malware scams that community organisations are unusually exposed to.',
    date: '2026-09-01',
    author: 'Sarah H.',
    readTime: '8 min read',
    category: 'Cyber & Privacy',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>The National Cyber Security Centre published its Cyber Security Insights report for the second quarter of 2026 on 20 August, covering the period from 1 April to 30 June. For charities, sports clubs, churches and community trusts, two numbers in it are worth sitting with.</p>

<h2>What the Latest Quarter Actually Showed</h2>
<p>The NCSC responded to 1,129 incident reports in the quarter, broadly level with the 1,164 reports received in the first three months of the year. Reporting volumes, in other words, are steady. What changed is severity. Of those reports, 92 were triaged for specialist technical support because of their potential national significance, up from 77 in the previous quarter. The remaining 1,037 did not require that level of response.</p>
<p>Reported direct financial losses came to $2.7 million for the quarter, a 52 percent fall from the $5.6 million reported between January and March. That headline drop is genuinely good news, but it hides an uncomfortable distribution. Scams and fraud returned as the most commonly reported category with 348 incidents, yet accounted for only around $860,000 of the total. Unauthorised access incidents were far less common and accounted for roughly $1.3 million — about half the quarter\'s entire reported loss. A small number of intrusions did most of the damage.</p>
<p>Phishing and credential harvesting sat second on volume. It remains the entry point for a large share of the unauthorised access that follows.</p>

<h2>Why the Report Singled Out QR Codes</h2>
<p>The NCSC devoted one of the report\'s two feature articles to QR code phishing, under the title "QR codes: Think before you scan". The technique attracted wider public attention this year after incidents involving Christchurch parking meters, where fraudulent codes were used to direct people to pages designed to capture payment details.</p>
<p>The mechanics are simple. A printed sticker or a code embedded in an email carries no visible destination. A person who would never click a suspicious hyperlink will scan a code on a poster without hesitation, because the code looks like part of the physical furniture of the venue. The phone opens the page in a mobile browser, where the address bar is truncated and the visual cues that help people spot a fake are largely absent.</p>
<p>Community organisations are unusually exposed here for reasons that have nothing to do with technical sophistication. Charities have moved donation collection onto QR codes at speed, precisely because contactless giving works: a code on a collection bucket, a table card at a fundraising dinner, a poster in a shop window, a slide at the end of a presentation. Those codes are printed in bulk, distributed to volunteers, displayed in public spaces for weeks, and almost never audited. Overlaying a fraudulent sticker on a legitimate donation code is trivially easy, and the charity may only discover it when the takings do not match the foot traffic — or when a donor calls to ask why their card was charged twice.</p>
<p>The second feature article, "Malware: Silent predators of cyberspace", covers a related trend the NCSC observed this quarter: an increase in reports where victims were persuaded to install malicious software themselves. That pattern travels well into volunteer environments, where the person managing the database is often the person who is most willing to help and least likely to have had security training.</p>

<h2>The Gap Between an Incident and a Claim</h2>
<p>A fraudulent donation code is an unpleasant discovery, but the loss to the organisation is often modest — the money never reached the charity\'s account in the first place. The exposures that carry real financial consequence sit elsewhere, and they are the ones most community organisations have not priced.</p>
<p>The first is the Privacy Act 2020 obligation. If credentials harvested through a phishing email give someone access to a supporter database, a client management system, or a shared drive holding case notes, the organisation has a notifiable privacy breach if the breach has caused or is likely to cause serious harm. That triggers notification to the Office of the Privacy Commissioner and to affected individuals. Working out who was affected, what was accessed, and what must be disclosed requires forensic investigation, and that investigation is not something a volunteer treasurer can run.</p>
<p>The second is business interruption in the non-commercial sense. A ransomware event or a locked-out finance system does not stop a charity earning revenue in the way it stops a retailer, but it does stop grant reporting, payroll, rostering, and service delivery. Organisations working with vulnerable people cannot simply pause for three weeks while systems are rebuilt.</p>
<p>The third is funds transfer fraud. Where a compromised email account is used to redirect a supplier payment or a grant disbursement, the money leaves the account legitimately, on the organisation\'s own authority. Whether that loss is recoverable depends on whether the policy in question is a cyber policy, a crime or fidelity policy, or neither.</p>

<h2>What Cyber Cover Does and Does Not Reach</h2>
<p>A cyber liability policy for a not-for-profit typically funds the response rather than reimbursing the theft. Expect incident response and forensic investigation costs, legal advice on notification obligations, the cost of notifying affected individuals, system restoration and data recovery, defence costs for regulatory investigation, and in most wordings, cover for extortion demands and the specialists who negotiate them.</p>
<p>What it usually does not do is replace money taken from a bank account. That sits with crime or fidelity cover, and the two policies are frequently held by different organisations or not held at all. Trustee liability cover is a third distinct thing again: it responds to claims against individual board members arising from governance decisions, which may include a claim that the board failed to manage a foreseeable risk, but it does not restore the funds or fund the breach response.</p>
<p>Most claims of this kind touch two or three of those policies at once. The question worth putting to a broker in plain terms is: if our email is compromised, a supplier payment is redirected, and our donor list is copied, which of our policies responds to which part of that, and where are the gaps between them?</p>

<h2>Controls That Cost Nothing</h2>
<p>Insurers price cyber cover partly on process, so several of the steps that reduce risk also reduce premium. Multi-factor authentication on email and cloud storage is the single highest-value control and is free on every mainstream platform. Donation QR codes should be checked physically at the start and end of every event and should be generated by one named person rather than by whoever is closest to a laptop. Bank account changes for any supplier should be verified by calling a number already held on file. Access to systems should be reviewed whenever a staff member or volunteer leaves a role, which in a high-turnover volunteer environment means quarterly rather than annually.</p>
<p>None of this requires an IT department. It requires a board that treats digital process the way it treats cash handling.</p>

<h2>Where to Start</h2>
<p>If your organisation holds supporter data, takes donations electronically, or runs any part of its operations through cloud services, cyber cover belongs in the same conversation as public liability rather than as an afterthought at the end of it. Premiums for small and mid-sized community organisations are typically modest, and the response costs the policy funds are the part boards consistently underestimate.</p>
<p>To review your organisation\'s cyber and privacy exposure alongside the rest of your programme, <a href="/contact/">get a quote</a> from one of our specialist charity insurance brokers.</p>
    `,
  },
  {
    slug: 'tier-3-4-reporting-charity-insured-values',
    title: 'New Reporting Rules and Your Insured Values',
    excerpt: 'The revised Tier 3 and Tier 4 reporting standards simplified life for small charities — but one of the things they simplified away was the annual list of assets that used to prompt boards to check their sums insured.',
    date: '2026-09-01',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Most small charities experienced the revised reporting standards as a relief. The External Reporting Board issued updated Tier 3 and Tier 4 not-for-profit standards in May 2023, mandatory for accounting periods beginning on or after 1 April 2024, with early adoption permitted for periods ending after 15 June 2023. For a Tier 4 organisation — one with annual operating expenses under $140,000 — the new standard is meaningfully less demanding than the one it replaced. That is a good outcome for boards run by volunteers.</p>
<p>It also removed something quietly useful.</p>

<h2>What Changed in the Standards</h2>
<p>The revised standards apply to registered charities and to incorporated societies that have re-registered under the Incorporated Societies Act 2022 and are not classified as small. Tier 3 covers organisations with annual expenses under $2 million; Tier 4 covers those under $140,000. Both tiers prepare a Performance Report rather than a full set of financial statements.</p>
<p>Two changes matter for the purposes of this article. The service performance section dropped the terms "outcomes" and "outputs" in favour of language aligned with the Tier 2 standard, which is a presentational improvement rather than a substantive one. More consequentially for Tier 4 entities, the standard no longer requires a Statement of Resources and Commitments.</p>
<p>Separately, the Charities Amendment Act 2023 gave the Chief Executive of the Department of Internal Affairs power to exempt very small charities from preparing general purpose financial reports in accordance with the standards altogether. Those charities still file an annual return containing basic financial information, but the reporting burden drops again.</p>

<h2>Why the Statement of Resources Mattered</h2>
<p>The Statement of Resources and Commitments was never intended as an insurance document. It asked an organisation to list what it owned and what it was committed to — land and buildings, vehicles, significant equipment, investments, and on the other side, loans, leases, and guarantees. It was a plain-language inventory, prepared annually, reviewed by the board, and filed publicly.</p>
<p>For a great many small charities it was also the only moment in the year when anyone sat down and wrote out a list of the organisation\'s physical assets. Preparing it surfaced the marquee bought two years ago, the trailer donated by a member, the sound system upgraded after a fundraiser, the kitchen refit at the hall. Whether or not the treasurer then thought about insurance, the list existed, and it was the natural thing to hand a broker at renewal.</p>
<p>Without that annual prompt, nothing in the reporting cycle asks a Tier 4 board what it owns. The sums insured on the policy stay where they were set, renewal after renewal, while the asset base moves underneath them.</p>

<h2>How Underinsurance Actually Develops</h2>
<p>Underinsurance in the community sector rarely arrives through carelessness. It accumulates through three ordinary processes.</p>
<p>The first is acquisition without registration. Donated and grant-funded assets enter an organisation outside the normal purchasing path. Nobody raises a purchase order for a trailer someone gifted, and nobody tells the broker.</p>
<p>The second is replacement cost drift. Construction and equipment costs have moved substantially over the past five years. A hall insured for a rebuild figure set in 2020 may be materially short of what rebuilding it would cost today, and the gap widens every year the figure is not revisited. This bites hardest on exactly the buildings communities can least afford to lose — halls, clubrooms, marae facilities, heritage churches — because their rebuild cost bears little relation to any market valuation.</p>
<p>The third is scope creep in activities. An organisation that added a food rescue operation, a van, and a commercial-grade chiller has changed its risk profile in ways a property schedule written for an office and a photocopier does not reflect.</p>
<p>Where a policy carries an average or co-insurance clause, the consequence of underinsurance is not simply that a total loss pays out less than the rebuild cost. A partial loss can also be reduced in proportion to the shortfall. An organisation insured for 60 percent of true replacement value may recover 60 percent of a partial claim, which is the point at which a manageable event becomes an existential one.</p>

<h2>The Governance Review Is the Obvious Place to Do This</h2>
<p>Registered charities must formally review their governance procedures before 5 October 2026, and at least every three years after that. Charities Services has indicated the annual return will ask whether the review has been done and when. That review is a compliance obligation with a deadline, which means it is one of the few pieces of work a volunteer board will reliably schedule.</p>
<p>It is also the right container for an asset and insured-values check. A governance review that examines financial oversight without asking whether the organisation\'s assets are adequately insured has looked at half the picture. The practical version takes an hour: list what the organisation owns, note what each item would cost to replace today rather than what it cost to buy, flag anything acquired since the last renewal, and identify any building where the sum insured has not been revisited in three years or more.</p>

<h2>Building the Register the Standards No Longer Require</h2>
<p>An asset register does not need to be sophisticated. A spreadsheet with a description, an acquisition date, a current replacement estimate, and a location column covers most of what a broker needs. Buildings warrant more care: a formal replacement-cost valuation is worth commissioning every three to five years for any structure the organisation could not operate without, and insurers will generally accept a professional valuation as the basis for a sum insured without further argument.</p>
<p>Keep the register with the governance review documentation rather than in the treasurer\'s personal files. Volunteer boards turn over, and the value of a register lies in the next committee being able to find it.</p>

<h2>A Reporting Simplification, Not a Risk Reduction</h2>
<p>The revised standards reduced what small organisations must report. They did not reduce what those organisations own or what it would cost to replace it. Boards that relied, even unconsciously, on the annual reporting cycle to keep asset information current now need to create that prompt deliberately.</p>
<p>If your organisation has not reviewed its sums insured since the reporting changes took effect, the governance review deadline is a natural moment to do it. To have your property schedule and replacement values reviewed alongside the rest of your cover, <a href="/contact/">get a quote</a> from one of our specialist charity insurance brokers.</p>
    `,
  },
  {
    slug: 'losing-a-government-contract-insurance-review',
    title: 'Losing a Major Contract: The Insurance Review Boards Forget',
    excerpt: 'When a large government contract ends, boards move quickly on staffing and premises. The insurance programme is usually left until renewal — and that is where the expensive mistakes happen.',
    date: '2026-09-15',
    author: 'Sarah H.',
    readTime: '8 min read',
    category: 'Risk Management',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>In early September, Visionwest Community Trust went public with the news that it understood Health New Zealand had awarded a five-year, roughly one-billion-dollar Home and Community Support Services contract to a group of businesses, excluding several established charitable providers. Visionwest said the decision could disrupt care relationships for more than a quarter of the 7,000 older and disabled people it supports across Auckland, Bay of Plenty, Waikato and the Rotorua Lakes District, and would affect more than 650 employees delivering care in people's homes. Health New Zealand's internal audit review of the procurement process concluded it was fair, reasonable and transparent.</p>

<p>Whatever view you take of the procurement question, the operational reality is one that hundreds of contracted providers will recognise. A single tender outcome can remove a large share of an organisation's revenue and workforce inside one funding round. Boards respond quickly on the obvious fronts: staff consultation, premises, vehicle fleets, service transition. The insurance programme almost always gets left until the next renewal date, and that delay is where organisations lose money they did not need to lose.</p>

<h2>Claims-Made Policies Do Not End When the Contract Does</h2>

<p>The most costly misunderstanding in this situation involves how professional indemnity, trustee liability and employment practices policies actually work. These are claims-made policies. They respond to claims <em>notified during the policy period</em>, not to work performed during the policy period. If your organisation delivered home-based support for eight years, cancelled its professional indemnity policy when the contract ended, and a complaint about care delivered in 2024 arrives in 2027, there is no live policy to notify. The claim is uninsured.</p>

<p>The answer is run-off cover, sometimes called extended reporting period cover. It keeps a claims-made policy alive for claims arising from past work after the activity itself has stopped. Run-off is usually purchased for a defined period — three years and six years are common — and is typically cheaper than the original premium because no new work is being performed. It is also almost always cheaper to arrange at the point the policy would otherwise lapse than to reconstruct after a claim has landed.</p>

<p>Organisations exiting a service line should identify every claims-made policy in the programme and decide consciously whether each one needs a run-off period. That decision belongs in the board minutes, because if a complaint surfaces three years later, the question of who decided to leave the exposure uninsured will be asked.</p>

<h2>Restructures Generate Employment Claims</h2>

<p>An organisation that loses hundreds of care roles is running a restructure, and restructures are the most reliable source of employment disputes in the not-for-profit sector. Personal grievance claims commonly allege procedural defects rather than bad faith: consultation that was too short, a selection matrix applied inconsistently, redeployment options that were not genuinely offered, or a decision that appeared to have been made before the consultation began.</p>

<p>Employment practices liability cover — sold in this country as a standalone policy or, more often, as an extension to a trustee liability or management liability policy — funds the legal costs of defending those claims and, depending on wording, settlements and awards. Two features matter more than the headline limit. The first is whether the policy covers claims by volunteers and contractors, not just employees, which is relevant where support workers are engaged on varied terms. The second is the sub-limit, because employment practices extensions frequently carry a sub-limit well below the main policy limit, and a moderately sized restructure can exhaust it.</p>

<p>The timing point matters as much as the cover point. A policy taken out after the restructure has been announced will exclude the circumstances that were known before inception. The time to check the employment practices section is before the consultation document goes out, not after the first grievance arrives.</p>

<h2>Reducing Cover Too Fast</h2>

<p>The instinct when revenue falls is to reduce expenses, and insurance is a visible line item. The risk is that an organisation reduces cover faster than it reduces exposure. Several specific traps recur.</p>

<p>Vehicle fleets do not disappear on the day a contract ends. Cars stay on the books, insured and often still driven, while they are sold or redeployed. Cancelling motor cover in advance of actual disposal leaves a period where a staff member drives an uninsured vehicle on organisational business.</p>

<p>Leased premises carry obligations that outlast the service. If the lease runs for another four years, so does the requirement to insure the fitout, the glass and the landlord's interest — regardless of whether the programme that occupied the building still exists.</p>

<p>Public liability limits reflect the severity of a potential claim rather than the volume of activity. Running half as many services does not halve the cost of a serious injury claim. Reducing a limit from five million to two million to save premium creates a gap that only becomes visible in the one claim that exceeds it.</p>

<p>Statutory liability and cyber cover respond to exposures tied to records and obligations rather than to current activity. An organisation still holds client files, still has Privacy Act 2020 obligations in relation to them, and still faces regulatory investigation risk after a service transfers.</p>

<h2>The Wraparound Problem</h2>

<p>Brook Turner, Visionwest's director of partnerships, made a point in the September release that has a direct insurance consequence. Removing a major service from a charity, he said, "does not affect just one operational division." It changes what the organisation is able to do when people's needs fall outside a single government contract.</p>

<p>Integrated charities cross-subsidise. Revenue from a contracted service supports the infrastructure — the coordinators, the case management systems, the vehicles, the office — that makes housing support, food assistance, financial mentoring and counselling possible alongside it. When the contracted service goes, those other activities continue with a thinner support structure behind them.</p>

<p>From a risk perspective this is the moment when incidents become more likely, not less. Fewer staff supervise the same volunteers. Policies are reviewed less often. Health and safety systems that were maintained because a funder audited them stop being audited. Documentation slips because the person who maintained it has gone. Reducing insurance at exactly the point where operational controls are weakening is the wrong direction of travel, and a broker who understands the sector will say so.</p>

<h2>What to Do in the First Fortnight</h2>

<p>The practical sequence is short. List every policy in the programme and mark which are claims-made and which are occurrence-based, because only the first group needs a run-off decision. Confirm the employment practices position, including the sub-limit and whether contractors are covered, before any consultation document is issued. Identify which assets and obligations survive the contract — vehicles, leases, equipment, client records — and insure those on their actual timeline rather than the contract's. Ask the broker to model a reduced programme against the exposures that genuinely fall away, rather than applying a flat percentage cut.</p>

<p>Then record the decisions. Charities registered with Charities Services now have a statutory duty to review governance procedures before 5 October 2026 and at least every three years afterwards, and a documented insurance review carried out during a major operational change is exactly the kind of evidence that duty contemplates. It is also the record that protects individual board members if the wisdom of a decision is questioned years later.</p>

<h2>Talk to Someone Who Places This Cover</h2>

<p>Run-off periods, employment practices sub-limits and the interaction between statutory liability and trustee liability are technical areas where generic commercial advice tends to be thin. charityinsurance.co.nz connects organisations with Registered Financial Service Providers who work with not-for-profit clients and have managed contract transitions before. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: VisionWest Community Trust media release, 3 September 2026; Charities Amendment Act 2023; Charities Services guidance on reviewing governance procedures.</em></p>
`,
  },
  {
    slug: 'pokie-grant-findings-charity-funding-risk',
    title: 'What the Pokie Grant Findings Mean for Funded Groups',
    excerpt: 'Internal Affairs found up to $28 million that should have reached community groups was spent on trust costs instead. For grant-funded organisations, the follow-on effects are practical.',
    date: '2026-09-15',
    author: 'The CharityInsurance Crew',
    readTime: '8 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>On 11 September 2026 the Department of Internal Affairs released the findings of a multi-year investigation into class 4 gambling operators — the trusts that run pokie machines in pubs and clubs and distribute the proceeds as community grants. The department's director of gambling, Vicki Scott, told RNZ that up to $28 million which should have been available for community grants had instead been used to cover trust expenses, including buying gaming machines. About three-quarters of the country's 32 trusts were non-compliant to some degree, and roughly a third engaged in what she described as deliberate creative accounting.</p>

<p>The department has secured commitments to return $11.5 million to community organisations through grants, suspended one operator's licence for six days, and issued new financial guidance to the sector. Scott said she was hopeful around $20 million could eventually be recovered through repayment plans, and that the investigation was continuing.</p>

<p>For context, Scott put the annual flow of class 4 proceeds to communities at roughly $340 million. Sector representatives pushed back on the framing rather than the facts. Gaming Machine Association chair Peter Dengate Thrush noted the figure was spread across the ten-year period the department reviewed and represented a small proportion of total flow. Pub Charity chief executive Martin Cheer accepted some trusts may have misunderstood the rules but told RNZ that ignorance of the law was no excuse and that the trusts should have done better.</p>

<h2>Why This Reaches Funded Organisations</h2>

<p>Sports clubs, community halls, rescue services, arts organisations and youth groups across the country are funded in part by these grants. None of them did anything wrong here. But three consequences land on the recipient side regardless.</p>

<p>The first is funding volatility. Scott was explicit that trusts will have to tighten their belts over coming years to return money to communities. Repayment plans have to come from somewhere, and the operating costs of a gaming trust are relatively fixed. Organisations that budget on the assumption that last year's grant will roughly repeat should treat the next two funding rounds as genuinely uncertain.</p>

<p>The second is tighter administration. A regulator that has just published findings about accounting practices and issued new financial guidance will expect operators to demonstrate control over where grant money goes. That expectation flows downhill as more specific grant conditions, more detailed acquittal requirements, and more willingness to seek repayment where funds were applied outside the approved purpose.</p>

<p>The third is reputational. Public confidence in the funding model is now a live question. Hāpai Te Hauora's chief operating officer Jason Alexander said in a statement that giving back money that should never have been misspent is not a penalty but the bare minimum. Organisations that receive gaming grants and want to keep receiving them benefit from being visibly, demonstrably clean about how the money is applied.</p>

<h2>Grant Conditions Are a Liability Exposure</h2>

<p>Boards tend to treat grant conditions as administrative, and they are not. A grant made for a specific purpose creates an obligation to apply the funds to that purpose. Where the money is spent elsewhere — even for a defensible operational reason, even with good intentions — the funder can seek repayment, and depending on the structure the individuals who authorised the spending can be named in that recovery action.</p>

<p>This is more common than it sounds, and it usually has nothing to do with dishonesty. A grant is approved for a minivan; the vehicle purchase is delayed; the funds sit in the general account and get used for wages during a cashflow squeeze; the intention is to replace them. Six months later the money has not been replaced and the acquittal is due. Nobody stole anything, but the organisation has a repayment obligation it cannot meet and a board that authorised the transfer.</p>

<p>Three controls prevent almost all of this. Restricted grant funds should be tracked separately in the accounts and reported to the board as a distinct line, so the balance is visible every month rather than at year end. Any decision to apply restricted funds to another purpose should require explicit board approval and, where the grant conditions require it, funder consent in writing before the money moves. And the acquittal deadline for every grant should sit on the governance calendar alongside the annual return, not in one staff member's inbox.</p>

<h2>Where Insurance Fits, and Where It Does Not</h2>

<p>Two covers are relevant here and they are frequently confused.</p>

<p>Fidelity or crime cover responds where money is taken dishonestly — an employee or volunteer diverting funds, falsifying invoices, or manipulating records for personal gain. It reimburses the organisation for the stolen amount, subject to policy terms and proof. This matters in the grant context because organisations handling restricted funds often have thin segregation of duties, with one person raising invoices, approving payments and reconciling the account. Most fidelity policies require some level of internal control as a condition of cover, and a board that has never asked what those requirements are may find them unmet at claim time.</p>

<p>Trustee liability cover, by contrast, responds to claims made against individual board members for governance decisions — including a funder's action to recover misapplied funds, or a Charities Services investigation into how an organisation was run. It funds legal defence costs, which are usually the largest expense in any such matter, and can respond to damages awarded personally against a trustee.</p>

<p>The distinction is worth stating plainly. Fidelity cover addresses money taken dishonestly. Trustee liability addresses claims against the people who govern. Neither policy reimburses a grant that was spent on the wrong thing through ordinary administrative error, because that is not a loss caused by dishonesty and it is not a third-party claim. The only protection against that outcome is the control environment, which is precisely why funders are increasingly interested in it.</p>

<h2>What Boards Should Do This Quarter</h2>

<p>The immediate task is a stocktake. Identify every current grant, its approved purpose, its acquittal deadline, and the balance of funds still held against it. Reconcile that list to the bank position. Organisations that cannot complete this exercise from existing records have identified their first governance improvement.</p>

<p>The second task is a stress test on the budget. If gaming grant income fell by a quarter over the next two funding rounds, which activities stop, and which fixed costs — insurance, lease, audit, compliance — continue regardless? Answering that in September is considerably more comfortable than answering it in the week a grant application is declined.</p>

<p>The third task fits neatly with a deadline already in the diary. Registered charities must review their governance procedures before 5 October 2026 and at least every three years thereafter under the Charities Amendment Act 2023. Financial delegations, restricted fund handling, grant acquittal responsibility and insurance adequacy all sit within scope of that review. Organisations doing the work anyway should use it to cover the ground this investigation has just made topical.</p>

<h2>Getting the Cover Right</h2>

<p>Fidelity limits are frequently set at a level chosen years ago and never revisited, and the internal control conditions attached to them are rarely read until a claim is made. charityinsurance.co.nz connects community organisations with Registered Financial Service Providers who place fidelity and trustee liability cover for grant-funded groups and can tell you what your policy actually requires of you. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Department of Internal Affairs class 4 gambling investigation findings, 11 September 2026; RNZ interview with DIA director of gambling Vicki Scott; Hāpai Te Hauora statement, September 2026; Charities Amendment Act 2023.</em></p>
`,
  },
  {
    slug: "health-and-safety-law-changes-volunteer-groups",
    title: "Health and Safety Law Changes: What Volunteer Groups Need to Know",
    excerpt: "Changes to the Health and Safety at Work Act take effect on 1 April 2027. Here is how the new small and large split, critical risk and the clarified officer duty interact with the rules on volunteers, and what insurance can and cannot do.",
    date: '2026-10-10',
    author: 'The CharityInsurance Crew',
    readTime: '8 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>A substantial rewrite of workplace health and safety law is now on the statute book, and community organisations have less than six months to work out where they stand. The Health and Safety at Work Amendment Act 2026 received Royal Assent on 9 July 2026 and comes into force on 1 April 2027, according to <a href="https://www.mbie.govt.nz/business-and-employment/employment-and-skills/health-and-safety/health-and-safety-reform" target="_blank" rel="noopener noreferrer">MBIE's reform page</a>. For charities, clubs and trusts that run on volunteers, the changes interact with rules about volunteers that have been in the Act since 2015 and that many boards have never read closely.</p>

<h2>What the Amendment Act Changes</h2>

<p>WorkSafe's summary, <a href="https://www.worksafe.govt.nz/laws-and-regulations/acts/changes/understanding-the-changes-to-health-and-safety-law/" target="_blank" rel="noopener noreferrer">Understanding the changes to health and safety law</a>, describes four shifts that matter most to the sector.</p>

<p>The first is a new split between small and large organisations. WorkSafe defines a small business as one "having fewer than 20 workers for at least nine months of a financial year." From April 2027, according to WorkSafe's guidance on the <a href="https://www.worksafe.govt.nz/laws-and-regulations/acts/changes/updated-purpose-hswa/" target="_blank" rel="noopener noreferrer">updated purpose of the Act</a>, small organisations will only need to manage critical risks, while larger organisations must still manage all risks but prioritise critical ones when deciding where to spend time and money.</p>

<p>The second is the idea of critical risk itself. WorkSafe's page <a href="https://www.worksafe.govt.nz/laws-and-regulations/acts/changes/what-is-critical-risk/" target="_blank" rel="noopener noreferrer">What is a critical risk?</a> says a critical risk is one that is likely to lead to death, a notifiable injury, illness, incident or occupational disease, or a risk managed by regulations under the Act.</p>

<p>The third is the officer duty. WorkSafe says officer duties "have been clarified to focus on governance functions": understanding the relevant risks, making sure the organisation has the resources and processes to manage them, and verifying that those resources and processes are being used. Any duties an officer has as a worker are separate.</p>

<p>The fourth is recreational land. WorkSafe states that "Landowners will no longer have health and safety duties for people using their land for recreation purposes", although duties still apply where the recreation is connected to the landowner's work or where work is happening at the same time and place. Trusts that own reserves, tracks or sanctuaries open to the public should read that change carefully rather than assume it ends their exposure.</p>

<h2>Where Volunteers Fit</h2>

<p>None of the WorkSafe pages on the reform discusses volunteers directly, so the existing rules carry the weight. Under <a href="https://legislation.govt.nz/act/public/2015/70/en/2025-04-05B.pdf" target="_blank" rel="noopener noreferrer">section 19 of the Health and Safety at Work Act 2015</a>, a volunteer worker is a volunteer who works for the organisation with its knowledge or consent, on an ongoing and regular basis, as an integral part of what it does. WorkSafe's guidance on <a href="https://www.worksafe.govt.nz/managing-health-and-safety/getting-started/understanding-the-law/volunteers/keeping-volunteers-healthy-and-safe/" target="_blank" rel="noopener noreferrer">keeping volunteers healthy and safe</a> confirms that volunteer workers are classed as workers, while casual volunteers are treated as "other persons" at a workplace, in the same group as visitors.</p>

<p>The Act also lists activities that never make someone a volunteer worker: participating in fundraising, assisting with sports or recreation for an educational institute, sports club or recreation club, assisting an educational institute with activities outside its premises, and providing care for another person in the volunteer's own home.</p>

<p>This matters for the new small and large split. Because volunteer workers are workers under the Act, an organisation with a handful of paid staff and a large roster of regular volunteers should not assume it sits below the 20-worker line. WorkSafe has said it will publish further guidance on small organisations and critical risks before the changes take effect, and boards should check how that guidance treats volunteer workers before relying on small status.</p>

<h2>Groups With No Employees</h2>

<p>Some groups are outside the Act altogether. Section 17 defines a volunteer association as a group of volunteers working together for one or more community purposes where none of them employs anyone to carry out work for the association. WorkSafe confirms that volunteer associations are not PCBUs and so have no duties under the Act, but notes they may still owe a common law duty to take reasonable care of people involved in their activities. The moment a volunteer-run group employs someone, even part time, it becomes a PCBU.</p>

<p>That common law duty is where public liability cover does its work. A group that falls outside the Act can still be sued by someone injured at a working bee or a community event, and the cost of defending that claim does not depend on whether the regulator has any interest.</p>

<h2>Volunteer Officers</h2>

<p>Many charity boards are made up entirely of unpaid trustees or committee members. WorkSafe's guidance states that volunteer officers have the same due diligence duty as other officers, but do not commit an offence if they fail to meet it. That position comes from section 51 of the Act, which says a volunteer does not commit an offence under sections 47, 48 or 49 for failing to comply with a duty, except their own duties as a worker or as another person at a workplace.</p>

<p>Two cautions follow. First, an officer who is paid, such as a chief executive or a remunerated trustee, does not have that protection. Second, freedom from prosecution is not freedom from consequences. The organisation itself can still be prosecuted, and individual trustees can still face civil claims and, for registered charities, scrutiny under the Charities Act 2005. The clarified officer duty from April 2027 gives boards a clearer checklist to work through, and a minuted record of doing so is the best evidence that the duty was taken seriously.</p>

<h2>What Insurance Cannot Do</h2>

<p>Boards sometimes assume a statutory liability policy will pay a health and safety fine. It cannot. Section 29 of the Act provides that a policy indemnifying a person for a fine or infringement fee under the Act "is of no effect" to that extent, and makes it an offence to enter into, offer or pay such an indemnity, with penalties of up to $50,000 for an individual and $250,000 for any other person.</p>

<p>Section 29 is aimed at fines and infringement fees. It does not stop a policy from paying legal defence costs. Policy wordings differ on whether they also respond to reparation orders, investigation costs before any charge is laid, and claims against individual officers, so it is worth asking for those points to be confirmed in writing.</p>

<h2>Where Insurance Does Fit</h2>

<p>Three covers line up against the exposures described above.</p>

<p>Statutory liability responds to the organisation's own regulatory exposure, within the limits set by section 29. Trustee liability, sometimes called association liability or D&amp;O, responds to claims against individual board members for governance decisions, including how the board discharged its due diligence duty. Volunteer personal accident cover fills a different gap: ACC weekly compensation is available to people who were employees, self-employed or shareholder-employees when injured, according to <a href="https://www.acc.co.nz/im-injured/financial-support/weekly-compensation" target="_blank" rel="noopener noreferrer">ACC's weekly compensation page</a>, so a retired or non-earning volunteer receives treatment support but no income replacement.</p>

<h2>A Practical Plan Before April 2027</h2>

<p>Start by deciding which category the organisation falls into: volunteer association, small organisation or large organisation, counting volunteer workers carefully. Then list the activities most likely to cause death or serious harm, because under the new framework those are what WorkSafe will look at first. Typical examples in the sector include working at height on halls and churches, vehicle and quad bike use, chainsaw work, water-based activities and crowd management at events.</p>

<p>Next, map the board's oversight against the three officer themes WorkSafe describes, and record it. Registered charities that have just completed their governance review under the Charities Act will find much of the groundwork already done. Finally, review the insurance programme with the same list in hand: confirm what the statutory liability policy pays given section 29, whether trustee liability extends to everyone who now counts as an officer, and whether volunteers who carry out critical-risk work are protected beyond ACC.</p>

<h2>Get Your Cover Checked</h2>

<p>Health and safety reform is a good moment to look at statutory liability, trustee liability and volunteer accident cover together rather than one at a time. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day. For more on protecting volunteers, see our <a href="/charity-insurance/volunteer-accident-insurance/">volunteer accident insurance</a> page.</p>

<p><em>Sources: MBIE; WorkSafe; Health and Safety at Work Act 2015, sections 17, 19, 29 and 51; ACC. All checked 10 October 2026.</em></p>
`,
  },
  {
    slug: "supplier-cyber-breach-charity-obligations",
    title: "When Your Software Supplier Is Hacked: What Charities Must Do",
    excerpt: "The NCSC Cyber Threat Report 2026 puts digital supply chains among the major risks of the year. When a platform holding your donor or client data is breached, the Privacy Act obligations stay with you.",
    date: '2026-10-10',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Cyber & Privacy',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Most charities no longer hold their most sensitive data on their own computers. Donor records sit in a cloud CRM, client notes in a case management platform, medication charts in a clinical system, and payroll with an outsourced provider. That arrangement is usually safer than a server in the office cupboard, but it creates a risk boards rarely discuss: what happens when the supplier is the one that gets hacked.</p>

<p>The National Cyber Security Centre's <a href="https://www.ncsc.govt.nz/news/cyber-threat-report-2026-leaders-need-to-prepare-now-for-the-impact-of-ai/" target="_blank" rel="noopener noreferrer">Cyber Threat Report 2026</a>, released on 24 September 2026, makes that question hard to ignore.</p>

<h2>What the NCSC Reported</h2>

<p>The <a href="https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf" target="_blank" rel="noopener noreferrer">full report</a> covers the year to June 2026. The NCSC received 4,673 incident reports, and $23.8 million in direct financial loss was reported to it. It handled 369 incidents of potential national significance, 162 of which were linked to criminal or financially motivated actors, an 18 percent increase on the previous year. Four incidents were classified as highly significant, which the NCSC says matches the number recorded over the previous ten years combined.</p>

<p>One of the report's judgements is devoted to digital supply chains. It says supplier compromises have caused major incidents over the past year, and explains why attackers favour them: one compromised vendor can give access to many client organisations. It also notes that many suppliers are based overseas and that organisations here often have little visibility of their security settings.</p>

<h2>Three Incidents Worth Knowing</h2>

<p>The report describes several incidents that show how supplier compromises reach organisations that did nothing wrong themselves.</p>

<p>In February 2026 a medication management platform used across the health and care sector was hacked. According to the NCSC, attackers altered some patient records, and operations were disrupted at many aged care facilities, hospices and community pharmacies while the system was offline.</p>

<p>In late December 2025 an attacker used a valid user's credentials, stolen by information-stealing malware, to access a widely used patient portal. The NCSC reports that sensitive information for more than 99,000 patients was taken, and that the Ministry of Health concluded the breach was largely preventable, citing weaknesses including multi-factor authentication that was not mandatory.</p>

<p>In May 2026 a breach of a US-owned cloud learning management system affected more than thirty tertiary institutions, schools and education suppliers, with the Ministry of Education estimating 110,000 to 120,000 students and staff affected. Any charity that runs training, tutoring or education programmes on a third-party platform faces the same structural risk.</p>

<h2>Your Privacy Act Obligations Do Not Transfer</h2>

<p>The most important point for boards is legal rather than technical. The Office of the Privacy Commissioner's guidance on <a href="https://www.privacy.org.nz/resources-and-learning/knowledge-base/view/596/" target="_blank" rel="noopener noreferrer">which agency reports a privacy breach</a> says an organisation that uses another organisation to handle a task on its behalf, such as storing data or running a mail-out, "remains responsible for reporting any privacy breaches". The guidance adds that the contract with the provider should require the provider to tell the organisation about any breach, and that section 11 of the Privacy Act 2020 determines whether one or both organisations are treated as holding the information.</p>

<p>The Commissioner applied that principle after the patient portal incident. Its <a href="https://www.privacy.org.nz/assets/DOCUMENTS/20260901-Notice-for-Primary-Care-Providers-re-MMH-data-breach-reporting-requirements-A1151130.pdf" target="_blank" rel="noopener noreferrer">notice to primary care providers</a> explains that providers using third-party platforms are generally responsible for reporting serious breaches under section 114, but that in that case the platform's own notification satisfied the requirement and individual providers did not need to notify separately. That was a specific decision about one incident. A charity should not assume the same outcome when its own supplier is breached.</p>

<p>In practice, the charity that collected the information is likely to be the one its clients, donors and funders hold responsible, regardless of where the breach occurred.</p>

<h2>Questions to Ask Your Suppliers</h2>

<p>The NCSC report recommends that organisations assess suppliers' cyber security as part of procurement, write specific data protection and security expectations into contracts, get ongoing assurance that suppliers maintain them, and plan and exercise a response to a breach involving a third-party application. For a charity, that translates into a short set of questions for each supplier that holds personal information.</p>

<ul>
<li>Where is our data stored, and who can access it?</li>
<li>Is multi-factor authentication enforced for every user, including our staff and volunteers?</li>
<li>How quickly will you tell us if our data may have been accessed, and is that commitment in the contract?</li>
<li>What happens to our data if we end the contract or you cease trading?</li>
<li>What does the contract say about your liability to us if a breach on your side causes us loss?</li>
</ul>

<p>The last question often has an uncomfortable answer. Software terms often cap the supplier's liability, which can mean the cost of responding to a supplier breach may fall largely on the charity.</p>

<h2>Where Cyber Insurance Fits</h2>

<p>Cyber policies differ considerably in how they treat incidents that start at a supplier, and this is one of the most important areas to check before renewal.</p>

<p>Breach response cover, which funds forensic investigation, legal advice on notification, and communication with affected people, may respond where the charity's own data is compromised on a supplier's system, but some wordings require the incident to occur on systems the insured owns or controls. Business interruption cover is similar. Loss caused by a supplier's outage is often treated as dependent or contingent business interruption, which may be excluded, sub-limited or limited to named providers.</p>

<p>The <a href="/charity-insurance/charity-cyber-insurance/">charity cyber insurance</a> page explains how cyber cover sits alongside crime and trustee liability policies. For supplier risk specifically, ask whether the policy responds to a breach of your data held by a third party, whether dependent business interruption is included and at what limit, and whether the insurer's incident response panel can work with an affected supplier.</p>

<h2>A Short Checklist for the Board</h2>

<p>List every external platform that holds personal information about donors, clients, staff or volunteers. For each one, note what data it holds, whether multi-factor authentication is enforced, and what the contract says about breach notification. Make sure the charity's incident response plan includes a scenario where the supplier, not the charity, is breached. Then take the list to your insurance review and confirm how the cyber policy responds to each platform.</p>

<p>Registered charities that have just completed a governance review under the Charities Act 2005 may find supplier oversight was not covered. It is a reasonable item to add at the next board meeting.</p>

<h2>Get Your Cyber Cover Reviewed</h2>

<p>charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cyber cover for not-for-profit organisations and can explain how a policy treats incidents at your suppliers. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: NCSC Cyber Threat Report 2026; Office of the Privacy Commissioner. All checked 10 October 2026.</em></p>
`,
  },
  {
    slug: "donation-receipts-donee-status-budget-2026",
    title: "Donation Receipts and Donee Status: Getting It Right",
    excerpt: "A receipt missing one detail can cost a donor their tax credit. What Inland Revenue requires, how donee status works, and what Budget 2026's cap and refund transfers mean for receipting from 2027 and 2028.",
    date: '2026-10-10',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Governance & Compliance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>For many charities, the donation receipt is the least glamorous document they produce and one of the most consequential. A receipt that is missing a required detail can cost the donor their tax credit, and Budget 2026 has set out changes that will make receipts more central still. Inland Revenue's <a href="https://www.taxpolicy.ird.govt.nz/-/media/project/ir/tp/publications/2026/is-charities-not-for-profits.pdf?modified=20260528020135" target="_blank" rel="noopener noreferrer">Budget 2026 information sheet on charities and not-for-profits</a> describes a cap on the donation tax credit from April 2027, followed in April 2028 by in-year refunds and the option for donors to pass their refund straight to the charity.</p>

<p>This guide covers what donee status is, what a valid receipt must contain, what is changing, and where the risks sit for the people who run receipting.</p>

<h2>Donee Status Comes First</h2>

<p>A donor can only claim a tax credit for a gift to an approved donee organisation. Inland Revenue's page on <a href="https://ird.govt.nz/roles/not-for-profits-and-charities/setting-up/donee-organisations" target="_blank" rel="noopener noreferrer">donee organisations</a> explains that to qualify an organisation must use at least 75% of its funds both on purposes within the country and for charity work, or for the public good if it is not a charity. For registered charities, Inland Revenue checks eligibility itself and the charity does not need to apply. Charities that spend more than 25% of their funds on purposes overseas can apply for overseas donee status, which is a separate process.</p>

<p>Inland Revenue publishes a searchable list of approved donee organisations. It is worth checking that your organisation appears on it under its current name, particularly after a restructure, a merger or a change of legal form. A charity that has changed its structure should not assume donee status carried across automatically.</p>

<h2>What a Valid Receipt Must Show</h2>

<p>Inland Revenue's page on <a href="https://www.ird.govt.nz/roles/not-for-profits-and-charities/running-your-nfp/requirements-for-creating-donation-receipts" target="_blank" rel="noopener noreferrer">requirements for creating donation receipts</a>, last updated December 2025, lists what each receipt must include:</p>

<ul>
<li>the full name of the donor, or their partner's name</li>
<li>the amount of money donated</li>
<li>the date of the donation, or the tax year it was made in</li>
<li>a clear statement that it was a donation</li>
<li>the organisation's name and IRD number</li>
<li>the Charities Services registration number, if the organisation has one</li>
<li>official letterhead or an official stamp with the organisation's name</li>
<li>the full name, designation and signature of an authorised person</li>
<li>a unique receipt number, where applicable</li>
<li>the word "copy" or "replacement" on a replacement receipt</li>
</ul>

<p>Inland Revenue warns that if any details are missing, the donor may not be able to get money back for that donation. It also states that donations of property, including cryptoassets, do not qualify. A charity that accepts goods, shares or digital assets should not issue a donation receipt for them, however generous the gift.</p>

<h2>What Budget 2026 Changes</h2>

<p>The information sheet lists ten changes affecting the sector. Three bear directly on receipting.</p>

<p>From donations made on or after 1 April 2027, the amount eligible for the credit will be capped at the lower of $100,000 or the donor's taxable income. The rate stays at 33⅓%, so the maximum annual credit is $33,333.33. Inland Revenue's <a href="https://www.taxpolicy.ird.govt.nz/-/media/project/ir/tp/publications/2026/ris-changing-donation-tax-credit.pdf?modified=20260811213329" target="_blank" rel="noopener noreferrer">regulatory impact statement</a> estimates that about 350 donors, around 0.1% of claimants, would be affected, but that their donations represent about 10% of all donations claimed. It rates the effect on donee organisations as unknown. Charities that rely on a small number of very large gifts should talk to those donors early.</p>

<p>From 1 April 2028, individuals with reportable income such as salary and wages would be able to choose to receive refunds during the year rather than after it, claimed through the receipt upload feature in myIR. From the same date, donors would be able to elect to transfer their refund to the charity. The information sheet says transferred refunds would be paid as a single deposit to the charity's nominated bank account and would be anonymous, and that if the charity has no account set up the refund goes back to the donor.</p>

<p>The sheet notes that the proposals may change as the legislation moves through Parliament. The practical message is still clear: receipts that donors can upload cleanly, and a nominated bank account set up with Inland Revenue, will matter more from 2028 than they do now.</p>

<h2>Where the Risks Sit</h2>

<p>Receipting creates three exposures that boards tend to overlook.</p>

<p>The first is internal fraud. Whoever controls receipting can issue receipts for donations that were never made, or record cash gifts in the receipt book but not in the bank. Separating the person who issues receipts from the person who banks donations, and reconciling receipt numbers to deposits each month, closes most of that gap. Fidelity or crime cover is the insurance that responds when money is taken dishonestly, and many policies expect basic controls of this kind to be in place.</p>

<p>The second is privacy. A receipt file holds names, contact details and giving history, and donors who give to some causes may regard that history as sensitive. The same Privacy Act 2020 obligations apply to a spreadsheet of receipts as to any other database, and a breach involving donor records is exactly what cyber cover's breach response section is designed for.</p>

<p>The third is governance. Receipting is a compliance process like any other, and repeated errors are a board issue rather than an administrative one. Trustee liability cover funds the defence of claims and investigations against board members, but it does not fix a receipting system; only the board can do that.</p>

<h2>A Short Receipting Checklist</h2>

<p>Confirm your organisation is on Inland Revenue's donee list under its current name. Check your receipt template against every item on Inland Revenue's list, and use the sample in Inland Revenue's donation receipt template, form IR1130, if you are unsure. Make sure property donations are acknowledged with a thank-you letter, not a receipt. Separate receipting from banking and reconcile monthly. Before April 2028, decide who will manage the charity's nominated bank account for transferred refunds and how those anonymous deposits will be recorded.</p>

<h2>Check the Cover Behind the Controls</h2>

<p>Fidelity limits, cyber breach response and trustee liability are often set once and forgotten. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day. For a wider view of the Budget 2026 changes, see our article on <a href="/blog/budget-2026-charity-tax-changes-insurance-implications/">Budget 2026 charity tax changes</a>.</p>

<p><em>Sources: Inland Revenue, Donee organisations and Requirements for creating donation receipts; Inland Revenue Tax Policy, Budget 2026 charities and not-for-profits information sheet and regulatory impact statement on the donation tax credit. Checked 10 October 2026.</em></p>
`,
  },
  {
    slug: "closing-or-merging-a-charity-insurance-checklist",
    title: "Closing or Merging a Charity: The Insurance Checklist",
    excerpt: "Liability for past activity outlives the organisation. What Charities Services requires when a charity winds up or deregisters, and the run-off, asset and records decisions that should sit alongside it.",
    date: '2026-10-10',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Risk Management',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>When a board starts asking whether its organisation should merge with another, hand its work to a larger charity, or close, the focus is understandably on people, services and assets. Insurance tends to be handled last, often by cancelling every policy on the day the doors close. That is usually the most expensive way to do it.</p>

<p>This guide covers what Charities Services requires when a charity winds up or deregisters, and the insurance decisions that should sit alongside those steps.</p>

<h2>What Charities Services Requires</h2>

<p>Charities Services' guidance on <a href="https://www.charities.govt.nz/im-a-registered-charity/deregistration-and-winding-up/winding-up-a-charity" target="_blank" rel="noopener noreferrer">winding up a charity</a>, updated in June 2026, says a registered charity can choose to wind up at any time. Before it does, it should pay its outstanding debts and liabilities, collect money owed to it, and follow any wind-up clause in its governing document. Remaining assets such as investments, cash or land "must be distributed in accordance with the governing document and used only for charitable purposes", and can be transferred to another registered charity if the governing document allows. The charity must notify Charities Services and apply to deregister, update the Companies Office if it is incorporated, and contact Inland Revenue about its tax position.</p>

<p>The companion page on <a href="https://www.charities.govt.nz/im-a-registered-charity/deregistration-and-winding-up/deregistration" target="_blank" rel="noopener noreferrer">deregistration</a> sets out the consequences. A deregistered charity generally becomes liable for income tax unless another exemption applies, and may owe a one-off tax on accumulated assets held at the date of deregistration. To avoid that, within 12 months it must either distribute those assets to another registered charity or for charitable purposes, or reregister. It may also lose the ability to issue donation receipts and lose funders that only support registered charities.</p>

<p>A charity that is changing its legal structure rather than closing, for example moving from a trust to an incorporated society, can keep its registration number by updating its details and providing its new governing document.</p>

<h2>Claims Do Not Stop When the Charity Does</h2>

<p>The most important insurance point is that liability for past activity outlives the organisation. A complaint about a counselling session, a building that was not maintained, or a decision the board made years earlier can surface long after the charity has stopped operating.</p>

<p>Trustee liability, professional indemnity and employment practices policies are usually written on a claims-made basis. They respond to claims first made during the policy period, not to the work done during it. If those policies are cancelled when the charity closes, a later claim about earlier activity has nothing to respond to. Run-off cover, sometimes called an extended reporting period, keeps the policy able to accept claims about past activity for a set period after operations end. It is generally arranged before the policy lapses, so the decision belongs on the wind-up plan, not after it.</p>

<p>Former trustees have a direct interest in this. They are the people most likely to be named in a later claim, and once the charity has distributed its assets there may be no organisation left to fund their defence.</p>

<h2>Insure Assets on Their Real Timeline</h2>

<p>Assets do not disappear on the day services stop. Buildings stay standing until they are sold or transferred, vehicles stay on the road until disposal, and leased premises carry obligations until the lease ends. Property, motor and public liability cover should run until each asset has actually left the charity's hands, not until the last service was delivered. A vacant building can also trigger conditions in a property policy, so tell the insurer if premises will be empty for any length of time.</p>

<p>Wind-up is also a period of elevated fidelity risk. Assets are being sold, accounts closed and money moved to other charities, often by a shrinking group of people with less oversight than usual. Keeping fidelity or crime cover in place until the final distribution is made, and requiring two signatories for every transfer, is a sensible precaution.</p>

<h2>Records and Personal Information</h2>

<p>A closing charity still holds personal information about clients, donors, staff and volunteers, and the Privacy Act 2020 continues to apply to it. Decide early who will hold the records after closure, how long they need to be kept, and how anything no longer needed will be securely destroyed. If records are transferred to a successor charity, make sure the people concerned would reasonably expect that, and document the transfer. Cyber cover that is cancelled before the records are dealt with leaves a gap at an awkward moment.</p>

<h2>Merging Is Different</h2>

<p>In a merger, one organisation usually continues and takes on the activities, staff and sometimes the liabilities of the other. The continuing organisation's insurers need to know what it is taking on before the merger completes. Two questions matter most. First, does the continuing organisation's trustee liability and professional indemnity cover respond to claims about work the other organisation did before the merger? Many policies limit cover for earlier acts unless that is specifically agreed. Second, has the departing organisation arranged run-off on its own policies to protect its outgoing trustees? Both answers should be in writing before the merger date.</p>

<h2>Incorporated Societies That Missed Reregistration</h2>

<p>Some organisations are facing these questions involuntarily. According to the Companies Office's guidance on <a href="https://is-register.companiesoffice.govt.nz/help-centre/getting-started/how-recent-law-changes-affect-incorporated-societies/" target="_blank" rel="noopener noreferrer">recent law changes affecting incorporated societies</a>, any society that did not reregister by 5 April 2026 has been removed from the register. Restoration is possible on application before 6 April 2032. Our article on <a href="/blog/incorporated-societies-re-registration-what-happened/">what happens after the reregistration deadline</a> covers that process.</p>

<h2>A Wind-Up Insurance Checklist</h2>

<p>List every policy and mark which are claims-made. Decide on run-off for each claims-made policy, record the decision in the minutes, and arrange it before the policy lapses. Keep property, motor and public liability in place until each asset or obligation is actually gone. Maintain fidelity cover until the final distribution. Agree who will hold records and personal information after closure. If merging, confirm in writing how the continuing organisation's policies treat the other organisation's past activities.</p>

<h2>Talk to Someone Who Has Done This Before</h2>

<p>Run-off periods and merger arrangements are technical, and the decisions are hard to reverse once policies lapse. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Charities Services, Winding up a charity and Deregistration; Companies Office, How recent law changes affect incorporated societies. Checked 10 October 2026.</em></p>
`,
  },
  {
    slug: "volunteer-drivers-own-cars-insurance",
    title: "Volunteer Drivers and Their Own Cars: Who Is Covered?",
    excerpt: "When a volunteer crashes on the way to a delivery or appointment, ACC, the volunteer's own motor policy and the organisation's cover each play a different part. What NZTA, IRD and health and safety law require, and where the gaps are.",
    date: '2026-10-15',
    author: 'The CharityInsurance Crew',
    readTime: '8 min read',
    category: 'Volunteer Management',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>Volunteer drivers keep a large part of the community sector moving. They take older people to medical appointments, deliver food parcels, get teams to away games and collect donated goods, usually in their own cars. When one of those trips ends in a crash, three separate questions arise: who pays for the injuries, who pays for the vehicles, and whether the organisation met the duties it had. Each question has a different answer, and boards that have not worked through them in advance tend to find out on the worst possible day.</p>

<h2>Injuries: ACC Is the Starting Point</h2>

<p>For injuries, the accident compensation scheme does most of the work. ACC's page on <a href="https://www.acc.co.nz/im-injured/what-we-cover" target="_blank" rel="noopener noreferrer">what it covers</a> states that its no-fault scheme "covers everyone in New Zealand if you're injured in an accident" and that "It doesn't matter who you are or what you were doing when you were injured." A volunteer driver, their passengers and other road users hurt in a crash will generally have cover for treatment, whoever was at fault.</p>

<p>Income replacement is a different matter. ACC's <a href="https://www.acc.co.nz/im-injured/financial-support/weekly-compensation" target="_blank" rel="noopener noreferrer">weekly compensation page</a> says that to qualify "You need to be an employee, self-employed or a shareholder-employee", and that ACC pays up to 80% of income. Many of the most reliable volunteer drivers are retired. If one of them is injured on a delivery run, ACC helps with treatment but there are no earnings to replace. Volunteer personal accident cover exists to fill that gap with agreed benefits, and our <a href="/charity-insurance/volunteer-accident-insurance/">volunteer accident insurance</a> page explains how it works.</p>

<h2>The Car Itself: Usually the Volunteer's Own Policy</h2>

<p>ACC deals with injuries. Damage to the volunteer's car, and liability for damage to someone else's car or property, is a motor insurance question, and in most arrangements the policy that responds first is the volunteer's own private policy.</p>

<p>Private motor policies are written around the use the owner has declared. Whether a particular policy treats regular volunteer driving as ordinary private use, as something the insurer needs to be told about, or as a use it does not cover depends entirely on its wording. The safest approach is to ask every regular volunteer driver to check with their own insurer before they start, to get the answer in writing, and to give the organisation a copy. Keep that record with the driver's licence details.</p>

<p>Two practical issues follow even when the volunteer's policy does respond. The volunteer pays the excess, and a claim can affect their no-claims discount. Some organisations adopt a written policy on whether they will reimburse a volunteer's excess after an accident on the organisation's business, so that the decision is not made under pressure afterwards. Some commercial insurance programmes can also be extended to respond to the organisation's own liability arising from vehicles it does not own. Whether that is available, and whether it does anything for damage to the volunteer's car, varies between policies, so ask for the answer in writing rather than assume.</p>

<h2>When a Licence or Endorsement Is Needed</h2>

<p>Passenger transport licensing is the part most organisations overlook. NZ Transport Agency Waka Kotahi guidance on <a href="https://nzta.govt.nz/commercial-driving/taxis-shuttles-buses-and-other-passenger-services/volunteer-drivers-and-exempt-passenger-services" target="_blank" rel="noopener noreferrer">volunteer drivers and exempt passenger services</a> says drivers who are not paid for their service as a driver generally do not need a passenger (P) endorsement for vehicles carrying 12 or fewer people.</p>

<p>The same page describes an exemption under the Operator Licensing Rule 2017 for charitable organisations, among others. It applies where the vehicle is provided by the organisation or the driver, the driver is a volunteer or a staff member whose main job is not driving, the driver is reimbursed only for the running costs of the vehicle, and passengers pay only towards running costs rather than for the driver's service.</p>

<p>Larger vehicles are treated differently. According to NZTA, vehicles seating more than 12 people including the driver, such as minibuses and large vans, generally require a large passenger service licence, and volunteers driving them must hold a P endorsement. NZTA warns that driving these vehicles without one can lead to prosecution and may allow insurers to refuse claims. Any organisation running a van or minibus for clients, teams or youth groups should check its position with NZTA directly.</p>

<h2>Paying Drivers Back</h2>

<p>How drivers are reimbursed matters for tax, for licensing and for insurance. Inland Revenue's guidance on <a href="https://www.ird.govt.nz/roles/not-for-profits-and-charities/running-your-nfp/volunteers-student-loans/payments-expenses" target="_blank" rel="noopener noreferrer">volunteer payments and expenses</a> says "There's no tax to pay on the money you pay back to volunteers for expenses", including travel, provided the payment covers actual expenses or is a reasonable estimate of the likely cost. Payments for work, which IRD calls honoraria, are taxable.</p>

<p>The NZTA exemption also depends on reimbursement being limited to running costs. A flat payment per trip that looks more like a fee for driving can blur both lines, and it may also change how a motor insurer views the use of the car. Keep reimbursement tied to distance and actual costs, and record how the rate was set.</p>

<h2>The Organisation's Health and Safety Duties</h2>

<p>Under <a href="https://www.legislation.govt.nz/act/public/2015/0070/latest/DLM5976855.html" target="_blank" rel="noopener noreferrer">section 20 of the Health and Safety at Work Act 2015</a>, a workplace includes any place where a worker goes while at work, and "place" expressly includes a vehicle. For an organisation that is a person conducting a business or undertaking, a car being driven on its behalf by an employee or a volunteer worker is part of the workplace.</p>

<p>Not every group is caught. Section 17 of the Act excludes volunteer associations, meaning groups of volunteers working together for community purposes where none of them employs anyone to do work for the association. Section 19 defines volunteer workers as volunteers who work for the organisation with its knowledge or consent, on an ongoing and regular basis, as an integral part of its operations. A regular driver for a meals service is likely to fit that description. Our article on <a href="/blog/health-and-safety-law-changes-volunteer-groups/">health and safety law changes for volunteer groups</a> covers these definitions and the changes taking effect in April 2027.</p>

<p>Driving is one of the activities most likely to cause death or serious harm in community work, so it deserves attention in its own right. Sensible steps include sighting and recording licences, setting expectations on fatigue, phone use and passenger numbers, matching drivers to vehicles they are comfortable with, and having a clear process for reporting incidents and near misses.</p>

<h2>A Short Checklist</h2>

<p>List every activity that involves volunteers or staff driving for the organisation, and which vehicles are used. For each regular driver, record their licence and written confirmation from their own insurer that the use is covered. Decide in advance whether the organisation will reimburse excesses. Check NZTA's rules for any vehicle carrying more than 12 people. Tie reimbursement to actual running costs. Then review the organisation's own programme: whether its liability cover extends to vehicles it does not own, whether volunteer personal accident cover is in place for drivers who would receive no ACC weekly compensation, and whether trustee liability would respond to a claim about how driving was managed.</p>

<h2>Get Your Cover Checked</h2>

<p>Volunteer driving sits across motor, liability, accident and governance cover, which is why gaps are common. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: ACC, What we cover and Weekly compensation; NZ Transport Agency Waka Kotahi, Volunteer drivers and exempt passenger services; Inland Revenue, Volunteer payments and expenses; Health and Safety at Work Act 2015, sections 17, 19 and 20. Checked 15 October 2026.</em></p>
`,
  },
  {
    slug: "hiring-out-community-hall-insurance",
    title: "Hiring Out Your Hall: Liability, Hire Agreements and Insurance",
    excerpt: "Hall hire brings in income and other people's activities. How health and safety duties are shared with hirers, whose liability a claim really is, and what every hire agreement should cover.",
    date: '2026-10-15',
    author: 'The CharityInsurance Crew',
    readTime: '7 min read',
    category: 'Risk Management',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1920&q=80',
    content: `
<p>For many churches, sports clubs, community trusts and other not-for-profits, hiring out the hall is a steady source of income. The same building might host a weekday fitness class run as a business, a Saturday birthday party, a playgroup and a community meeting, each organised by someone other than the owner. Every one of those hires raises the same questions: who is responsible if someone is hurt, who pays if the building is damaged, and what the hire agreement should say.</p>

<h2>Two Organisations Under One Roof</h2>

<p>Where the hall owner employs anyone, it is a person conducting a business or undertaking (PCBU) under the Health and Safety at Work Act 2015, and <a href="https://www.legislation.govt.nz/act/public/2015/0070/latest/DLM5976897.html" target="_blank" rel="noopener noreferrer">section 37</a> places a specific duty on a PCBU that manages or controls a workplace. So far as is reasonably practicable, it must ensure that the workplace, the means of entering and leaving it, and anything arising from it are without risks to the health and safety of any person.</p>

<p>When a hirer runs its own business or undertaking in the hall, such as a dance school or a fitness class, the hall is a workplace for that hirer too, and both organisations can hold duties at the same time. The <a href="https://www.legislation.govt.nz/act/public/2015/70/en/latest/" target="_blank" rel="noopener noreferrer">Act</a> deals with this directly. Section 33 provides that more than one person may have the same duty at the same time. Section 34 requires each PCBU with the same duty, so far as is reasonably practicable, to consult, co-operate with and co-ordinate activities with the others, and a breach is an offence with a maximum fine of $20,000 for an individual and $100,000 for any other person. Section 31 provides that a duty under the Act cannot be transferred to another person.</p>

<p>The practical consequence is that a hire agreement cannot contract the owner out of its health and safety duties. What the agreement can do is record how the two organisations will share information about risks, who is responsible for what during the hire, and how incidents will be reported. That is the consultation and co-ordination the Act expects.</p>

<p>Groups made up entirely of volunteers, with no employees, are in a different position. Section 17 of the Act excludes volunteer associations from the definition of a PCBU, so they have no duties under the Act. They can still be sued under the general law by someone injured on their premises, which is where public liability insurance does its work.</p>

<h2>Whose Liability Is It?</h2>

<p>Injuries at a hired hall usually fall into one of two groups. Some arise from the building itself: a loose step, poor lighting in the car park, a faulty heater or a slippery entrance. Those claims are likely to be directed at the owner, and the owner's public liability policy is the cover that should respond.</p>

<p>Others arise from what the hirer does: an exercise class taught badly, a bouncy castle set up without proper anchoring, or a party where alcohol is poorly managed. Those claims are, in principle, the hirer's responsibility, but injured people often name everyone involved, including the owner. A commercial hirer should have its own public liability cover. A family hiring the hall for a birthday party usually does not, and if something goes wrong the claim may land on the owner by default.</p>

<p>Some insurance programmes can be extended to protect casual hirers who have no cover of their own, sometimes called hirer's liability. Whether that is available, and on what terms, depends on the insurer, so ask whether your programme can include it rather than assume.</p>

<h2>Damage to the Building</h2>

<p>A hall used by many groups carries more wear and more risk of accidental damage than one used by its owner alone. The owner's property policy is the main protection, but it is underwritten on the basis of how the building is used. If the hall has moved from occasional community use to regular functions, catering, children's activities or late-night events, tell the insurer. A change in use that the insurer did not know about is a common reason for a claim to be disputed.</p>

<p>Most owners also take a bond and include a clause making the hirer responsible for damage beyond fair wear and tear. A bond deals with small damage quickly without involving the insurer. For anything larger, the owner's property policy responds and the insurer may then seek to recover its costs from the hirer, which is another reason commercial hirers should hold their own cover.</p>

<h2>Councils Do the Same</h2>

<p>Councils that hire out their own community venues treat these issues as standard. Wellington City Council's <a href="https://wellington.govt.nz/community-support-and-resources/resources-and-facilities/council-venues-for-hire/bookable-venue-hire-terms-and-conditions" target="_blank" rel="noopener noreferrer">bookable venue hire terms and conditions</a>, for example, include separate sections on insurance, damage and liability, alcohol, and health and safety. A community hall does not need terms as long as a council's, but it should cover the same ground.</p>

<h2>A Hire Agreement Checklist</h2>

<p>A short written agreement for every hire, including regular ones, should identify the hirer and the person in charge on the day, and describe the activity. It should require commercial and regular hirers to hold public liability cover and to provide a certificate of currency before the first booking, with a note of the limit. It should set out who is responsible for damage, the bond and how it is returned. It should require the hirer to obtain any licence the activity needs, including for selling alcohol, and to follow the venue's rules on capacity, exits, cooking and heating. It should explain how the owner and hirer will share information about known hazards, and how injuries, incidents and damage must be reported. Finally, it should say what happens when the hirer brings in its own equipment or contractors.</p>

<p>Alongside the agreement, keep a simple induction for regular hirers covering exits, fire equipment, first aid, the location of the switchboard and who to call out of hours. A five-minute walk-through at the start of a hire is one of the cheapest risk controls available.</p>

<h2>Get Your Cover Checked</h2>

<p>If hire income has grown, or the building is used very differently from when the policy was arranged, it is worth having your public liability and property cover reviewed against how the hall is used today. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day. For more on liability at events, see our <a href="/charity-insurance/charity-public-liability/">charity public liability</a> page.</p>

<p><em>Sources: Health and Safety at Work Act 2015, sections 17, 31, 33, 34 and 37; Wellington City Council, Bookable venue hire terms and conditions. Checked 15 October 2026.</em></p>
`,
  },
  {
    slug: "raffles-housie-gambling-rules-fundraising",
    title: "Raffles, Housie and Prize Draws: The Rules for Fundraisers",
    excerpt: "Raffles and housie are gambling under the law. How the prize and turnover classes work, which prizes are banned, how a draw must be run, and the insurance questions cash and donated prizes raise.",
    date: "2026-11-01",
    author: 'The CharityInsurance Crew',
    readTime: "7 min read",
    category: "Governance & Compliance",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>Raffles, housie nights, prize draws and sweepstakes are some of the most common ways community groups raise money. They are also gambling under the law, and the rules that apply depend on how much is on offer. Getting the class right, choosing permitted prizes and running a clean draw all matter for compliance, and the cash and prizes involved raise insurance questions that many groups have never put to their insurer.</p>

<h2>Raffles Are Gambling</h2>

<p>The Department of Internal Affairs (DIA) regulates gambling under the Gambling Act 2003. Its page on <a href="https://dia.govt.nz/Services-Casino-and-Non-Casino-Gaming-The-Rules-for-Running-a-Gambling-Activity" target="_blank" rel="noopener noreferrer">the rules for running a gambling activity</a> states that lotteries include raffles and sweepstakes, and that each activity must follow the relevant game rules. The same page says gambling can be run by societies and, in very limited circumstances, by individuals, and that the money raised must go to authorised purposes. DIA describes authorised purposes as non-commercial, and either charitable or of benefit to the community.</p>

<h2>Which Class Is Your Raffle?</h2>

<p>DIA's <a href="https://dia.govt.nz/Regulating-gambling-classes-of-gambling" target="_blank" rel="noopener noreferrer">classes of gambling</a> page sets out three classes that cover raffles and similar activities.</p>

<ul>
<li>Class 1: prizes or potential turnover for one session do not exceed $500. No licence is needed.</li>
<li>Class 2: prizes for one session do not exceed $5,000 and potential turnover does not exceed $25,000. No licence is needed, but the activity must only be run by a society, the proceeds must go to authorised purposes, and details such as the society's name, the number of tickets, the closing date and the prizes must be clearly described at the point of sale.</li>
<li>Class 3: prizes exceed $5,000. A licence is required, the activity may only be run by a society, and DIA must be satisfied that it is financially viable.</li>
</ul>

<p>DIA notes that non-cash prizes count at their retail value. A donated car, holiday or handmade quilt is valued at what it would cost to buy, not what it cost the donor, so a raffle with a generous donated prize can move into class 3 without anyone on the committee noticing. New Zealand Police's page on <a href="https://www.police.govt.nz/advice-services/personal-and-community-safety/housie-and-raffles/housie-raffles-and-games-chance" target="_blank" rel="noopener noreferrer">housie, raffles and games of chance</a> sets out the same thresholds and adds that, for housie, at least 70 percent of turnover must be paid out as prizes. DIA states that a housie licence can only be granted to a corporate society.</p>

<h2>Prizes You Cannot Offer</h2>

<p>DIA lists prohibited prizes, including firearms, alcohol, tobacco, taonga tūturu and vouchers for commercial sexual services. The alcohol rule is the one most likely to matter to a community fundraiser, because a bottle of wine or a hamper with beer in it is a common donated prize. DIA also states that second-hand goods and non-residential land can be offered as prizes, and that the nature of prizes must be fully disclosed.</p>

<p>Food prizes have their own trap. The Ministry for Primary Industries <a href="https://www.mpi.govt.nz/food-business/exemptions-food-act-requirements/fundraising-social-community-event-food-act-requirements/" target="_blank" rel="noopener noreferrer">states</a> that selling homekill, or wild food you have caught or hunted yourself, is illegal, including using it as a prize or for fundraising.</p>

<h2>Running the Draw</h2>

<p>DIA's <a href="https://www.dia.govt.nz/Services-Casino-and-Non-Casino-Gaming-Lottery-Game-Rules" target="_blank" rel="noopener noreferrer">lottery game rules</a> include requirements that apply across classes 1 to 3. Where tickets are sold to the general public, the date, time and location of the draw must be publicly notified and the draw must be open to the public. Ticket sellers must collect enough details to identify and contact each buyer. Prizes may only go to the winners, must be delivered within three months of the draw (with exceptions such as a winner who cannot be found or who declines the prize), cannot carry any charge beyond the cost of entry, and cannot be changed once the lottery has started.</p>

<p>Class 3 lotteries carry further rules. The draw must be supervised by a person of standing in the community who is independent of the society, and the result must be notified publicly within one week. The society must provide an independently audited Audit and Prize Statement, completed by a chartered accountant in public practice who is not connected to the lottery, within three months of the draw. Ticket butts, unsold tickets, invoices, statements and other documents must be kept for six months after the draw.</p>

<h2>Where Insurance Comes In</h2>

<p>None of these rules are about insurance, but a raffle or housie programme creates several exposures that a standard not-for-profit policy may or may not pick up.</p>

<h3>Cash and takings</h3>

<p>Ticket sales are often in cash, collected by many volunteers over several weeks and held at someone's home until banked. Where money cover is included in a policy, it usually carries separate limits for cash on premises, cash in transit and cash held in a private residence, and conditions such as the use of a locked safe. Check those limits against your largest realistic total, not your average one.</p>

<h3>Theft by insiders</h3>

<p>Raffle and housie money is a common setting for internal theft, because records are thin and few people check them. Fidelity or crime cover is designed to respond to dishonesty by people inside the organisation, but insurers expect basic controls in return: numbered ticket books issued and reconciled, two people counting takings, and prompt banking. Our article on <a href="/blog/charity-fraud-fidelity-cover-nz/">fraud in the charitable sector</a> covers this in more detail.</p>

<h3>Prizes in your care</h3>

<p>A donated vehicle, boat, artwork or holiday is the society's responsibility until it reaches the winner, and DIA's rules can require a class 3 prize to be held for at least three months if the winner cannot be found. Ask whether your contents or property policy covers prizes held for a draw, including when they are displayed off-site, and whether a vehicle prize needs its own motor cover while it is parked at events or driven to the handover.</p>

<h3>Draw nights and housie sessions</h3>

<p>A public draw at a fundraising dinner, or a weekly housie session, is an event with members of the public on your premises. Public liability is the cover that responds to third-party injury or property damage claims, so the activity should fall within what you have described to your insurer. Our <a href="/charity-insurance/charity-event-insurance/">charity event insurance</a> page sets out what to check.</p>

<h3>Committee decisions</h3>

<p>A raffle run in the wrong class, with a prohibited prize, or with proceeds used for something other than authorised purposes, is a governance problem as well as a compliance one. Trustee or management liability cover may respond to some claims arising from committee decisions, but policies commonly exclude fines and deliberate breaches, so good process remains the main protection.</p>

<h2>A Short Checklist</h2>

<p>Before tickets go on sale, total the retail value of every prize to confirm the class, and check the turnover limit if you plan to sell a large number of tickets. Remove any prohibited prizes. Decide who will supervise the draw and publish the date, time and place. Issue numbered ticket books, record who holds each one, and reconcile every book against the cash banked. Keep your records for at least six months after the draw. Then check that your insurance covers the cash, the prizes, the event and the people handling the money.</p>

<h2>Get Your Cover Checked</h2>

<p>If raffles or housie have become a regular part of your fundraising, it is worth having your money, fidelity and liability cover reviewed against what you actually do. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Department of Internal Affairs, Classes of Gambling, The Rules for Running a Gambling Activity, and Lottery Game Rules; New Zealand Police, Housie, raffles and games of chance; Ministry for Primary Industries, Fundraising, social and community event Food Act requirements. Checked 1 November 2026.</em></p>
`,
  },
  {
    slug: "fundraising-food-stalls-food-act-rules",
    title: "Sausage Sizzles and Bake Sales: Food Rules for Fundraisers",
    excerpt: "When a food fundraiser needs to register under the Food Act 2014, what safe and suitable means, the homekill and donated food rules, and how to check your liability cover for food stalls.",
    date: "2026-11-01",
    author: 'The CharityInsurance Crew',
    readTime: "7 min read",
    category: "Risk Management",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>A sausage sizzle outside the hardware store, a cake stall at the school gala or a soup lunch after a working bee is about as familiar as community fundraising gets. Most of these do not need to be registered under the Food Act 2014, but the exemption has limits, it does not remove the duty to sell safe food, and a food poisoning complaint lands on the organisation that ran the stall. Here is what the rules say and where insurance fits.</p>

<h2>When You Do Not Need to Register</h2>

<p>The Ministry for Primary Industries (MPI) <a href="https://www.mpi.govt.nz/food-business/exemptions-food-act-requirements/exemptions-plans-programmes/" target="_blank" rel="noopener noreferrer">exemptions guidance</a> states that you do not need a food control plan or national programme if you sell food for fundraising less than 20 times a year, and gives sausage sizzles, raffles and charity events as examples. It points to Schedule 3 of the Food Act 2014 for the full list of exemptions, and to section 33 for individual exemptions, which must be applied for.</p>

<p>MPI's guidance on <a href="https://www.mpi.govt.nz/food-business/exemptions-food-act-requirements/fundraising-social-community-event-food-act-requirements/" target="_blank" rel="noopener noreferrer">fundraising, social and community event requirements</a> adds two further situations that do not need registration. Selling food once a calendar year at an event such as a local fair only requires you to make safe and suitable food. And sports or social club members providing food do not need to register when food is not the purpose of the event. MPI's example is a bowling club selling nibbles to members at a games night.</p>

<h2>When You Do Need to Register</h2>

<p>The same MPI page lists situations that need registration, including fundraising with food more than 20 times a year, catering or selling food at clubs, bars or restaurants, and bartering or exchanging food commercially. It says catered meals for clubs, or selling food at a club bar, will likely require registration. MPI also lists selling food more than once a year at fairs, markets or community events, so a group with a regular market stall should check which rule applies to it.</p>

<p>The 20-times limit is easy to pass without noticing. A group that runs a sausage sizzle most Saturdays through summer, or a weekly cake stall at a market, can reach it within a few months. Keep a simple log of every food fundraiser through the year so the committee knows where it stands.</p>

<p>For marae, MPI states that bringing kai to share does not require registration, but selling kai there does. Its <a href="https://www.mpi.govt.nz/food-business/exemptions-food-act-requirements/exemptions-plans-programmes/" target="_blank" rel="noopener noreferrer">exemptions guidance</a> separately treats food served where food is not the purpose of the gathering, such as at a tangi, as exempt.</p>

<h2>Safe and Suitable Still Applies</h2>

<p>Being exempt from registration is not an exemption from food safety. MPI states that exempt food must still be safe, meaning it won't make people sick, and suitable, meaning it meets rules around labelling and what it contains and is what people expect it to be. MPI publishes a short guide, "Hot tips for a safe and successful sausage sizzle", alongside its fundraising guidance. It also notes that councils may have their own requirements, including where you can sell food, and recommends contacting your local council before the event.</p>

<p>Simple habits help with both safety and any later complaint: keep raw and cooked food apart, cook sausages and meat right through, keep chilled food cold until it goes on the grill, have handwashing available, tell buyers what is in home baking, and keep receipts showing where ingredients came from. A written note of who ran the stall and what was sold is useful if anyone reports feeling unwell afterwards.</p>

<h2>Homekill, Wild Food and Donated Food</h2>

<p>MPI states that selling homekill, or wild food you have caught or hunted yourself, is illegal, including using it as a prize, for fundraising, for bartering or for contract supply. That rules out venison from a member's hunting trip on the barbecue, or a homekill lamb as a raffle prize.</p>

<p>Donated food has its own rule. MPI explains that the Food Act's "Good Samaritan" clause protects donors from liability if the food was safe and suitable when donated and came with the information the receiver needs. It only covers food the donor normally sells, not homemade items such as cakes, and donated food must keep its original labelling. Food banks and community pantries that receive donations from businesses should keep that labelling with the product when it is passed on.</p>

<h2>Where Insurance Comes In</h2>

<p>If someone becomes ill after eating at your stall, the complaint or claim will usually be directed at the organisation that ran it. Public liability policies commonly include products liability, the part that responds to injury or illness caused by something you sold or supplied, but some policies limit or exclude it, and most only respond to activities that have been declared. Check four things with your insurer or broker:</p>

<ul>
<li>that food sales and fundraising stalls are within the activities described on your policy, including off-site stalls outside shops and at markets;</li>
<li>that products liability is included, and what limit applies to it;</li>
<li>whether volunteers handling food are treated as insured persons under the liability policy;</li>
<li>whether the shop or venue hosting your stall requires a certificate of currency, and for what limit.</li>
</ul>

<p>Gas barbecues and hot plates also bring a burns and fire risk for volunteers and the public. WorkSafe's <a href="https://www.worksafe.govt.nz/managing-health-and-safety/getting-started/understanding-the-law/volunteers/volunteers-key-things-to-know/" target="_blank" rel="noopener noreferrer">guidance for volunteers</a> explains that organisations covered by the Health and Safety at Work Act 2015 must eliminate or minimise health and safety risks and have an emergency plan, and that organisations not covered by the Act still have a common law duty to take reasonable care of the people involved in their activities. ACC covers accidental injuries, but its <a href="https://www.acc.co.nz/im-injured/financial-support/weekly-compensation/how-payments-work" target="_blank" rel="noopener noreferrer">weekly compensation</a> is paid at up to 80% of earnings, which leaves little or nothing for volunteers who are retired or not in paid work. Volunteer personal accident cover can fill part of that gap.</p>

<h2>Get Your Cover Checked</h2>

<p>If food fundraising has become a regular part of what your group does, check that your liability cover reflects it. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day. For more on running events, see our guide to <a href="/blog/public-liability-charity-events-nz/">public liability for charity events</a>.</p>

<p><em>Sources: Ministry for Primary Industries, Who doesn't need a food control plan or national programme? and Fundraising, social and community event Food Act requirements; WorkSafe, Volunteers: key things to know; ACC, How weekly compensation payments work. Checked 1 November 2026.</em></p>
`,
  },
  {
    slug: "natural-hazards-cover-charity-buildings",
    title: "Natural Hazards Cover: Which Charity Buildings Qualify?",
    excerpt: "How Natural Hazards Commission cover applies to charity-owned houses, flats and rest homes, why halls, churches and offices rely on their own policy, and what to check with your insurer.",
    date: "2026-11-15",
    author: 'The CharityInsurance Crew',
    readTime: "6 min read",
    category: "Property Cover",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>Many charities own a mix of buildings: a hall or church, an office, perhaps an op shop, and sometimes a house, a block of flats or a rest home. After an earthquake, flood or landslide, those buildings can be treated very differently. Some come with government-backed natural hazard cover through the Natural Hazards Commission Toka Tū Ake (NHC). Others rely entirely on the organisation's own insurance policy. Knowing which is which matters when you set sums insured and plan for a bad event.</p>

<h2>What NHCover Is</h2>

<p>NHCover is the cover provided under the <a href="https://legislation.govt.nz/act/public/2023/1/en/latest/" target="_blank" rel="noopener noreferrer">Natural Hazards Insurance Act 2023</a>. NHC's <a href="https://www.naturalhazards.govt.nz/insurance-and-claims/about-nhcover/" target="_blank" rel="noopener noreferrer">About NHCover page</a> explains that it applies where there is a home insurance policy that includes fire insurance, and that a levy collected through that premium funds access to it. It covers a "dwelling", which NHC describes as residential premises that are self-contained and used, or capable of being used, as a home or holiday home. A dwelling can be a stand-alone house or one of a group of flats, units or apartments, and each home in a multi-unit building is covered separately.</p>

<p>NHC states that the building cover cap is generally $300,000 plus GST per dwelling. Land cover is limited: it applies to land under the home, land within 8 metres of it and the main access way up to 60 metres away, with separate maximums of $50,000 plus GST for retaining walls and $25,000 plus GST for bridges and culverts. NHC does not insure bare land without an insured home on it, and it does not pay for consequential losses or temporary accommodation. Anything above those limits depends on your private policy.</p>

<h2>Charity Buildings That May Qualify</h2>

<p>Because NHCover follows the use of the building rather than the type of owner, a charity or trust can hold residential property that falls within it. Examples include houses owned by a housing trust and let to tenants, a manse or vicarage, a caretaker's cottage on a camp or church site, and supported living homes where residents live on an ongoing basis. Whether a particular building qualifies depends on the definitions in the Act, so treat these as questions to ask your insurer rather than conclusions.</p>

<p>Rest homes are an important case. Section 6(2) of the Act treats buildings used for long-term accommodation for the elderly as dwellings, and NHC states that long-term elderly accommodation such as a rest home is treated as a dwelling for claims for damage that first occurred on or after 1 July 2024. Section 6(11) excludes buildings used primarily for non-accommodation purposes, and gives a hospital as an example, so a facility that combines rest home care with hospital-level care should confirm with its insurer how each part is treated.</p>

<h2>Buildings That Do Not Qualify</h2>

<p>Halls, churches, offices, shops, sports pavilions and community centres are not dwellings, so NHCover does not apply to them. Their natural hazard cover comes only from the organisation's own policy, which makes the policy terms far more important for those buildings.</p>

<p>Some accommodation is also excluded. Section 6(11) of the Act excludes temporary or transient accommodation, meaning stays of less than 28 days. That may affect night shelters, short-stay emergency housing, backpacker-style accommodation and camps where groups stay for a few nights at a time. If your organisation runs any of these, ask your insurer how the building is classified.</p>

<h2>Mixed-Use Buildings</h2>

<p>Charities often own buildings that combine uses, such as a flat above an op shop or a caretaker's apartment attached to a hall. Section 8 of the Act defines a mixed-use building as one whose residential percentage is less than 50%. In that case NHCover applies to the dwellings in the building and related common property, but not to the non-residential part. An example in section 20 of the Act explains that the share of a building used as a shop is not covered because the shop is not a residential building. The organisation's own policy needs to carry the rest.</p>

<h2>How Claims Work</h2>

<p>NHC's <a href="https://naturalhazards.govt.nz/insurance-and-claims/claims/make-a-new-claim" target="_blank" rel="noopener noreferrer">claims page</a> says that in most cases you should claim through your private insurer, who usually handles the claim for NHC. Brokers can also lodge a claim for you if you authorise them. NHC asks owners of buildings with more than 10 units to call 0800 DAMAGE directly. If you are not sure who insures a building, NHC will take a report of the damage, but it says the claim will not be progressed until you have identified your insurer and lodged a claim with them.</p>

<p>NHC also states that NHCover does not apply to any building that did not have a valid home insurance policy including fire cover at the time of the natural disaster. A residential property left off the organisation's insurance schedule, or insured under the wrong kind of policy, may have no NHCover at all.</p>

<h2>What to Check With Your Insurer</h2>

<p>A short review of your property schedule can reveal gaps before an event does. Ask your insurer or broker:</p>

<ul>
<li>which of your buildings are insured as residential and attract NHCover, and which are not;</li>
<li>for each residential building, how the private policy responds to damage above the NHC building cap;</li>
<li>for halls, churches, offices and other non-residential buildings, what natural hazard events the policy covers, what excess applies to natural hazard damage, and how that excess is calculated;</li>
<li>how mixed-use buildings and any short-stay accommodation are classified;</li>
<li>whether sums insured have been reviewed recently, since NHC's cap does nothing to fix an out-of-date sum insured on a non-residential building.</li>
</ul>

<p>It is also worth checking what happens to your activities if a building is out of action. NHC does not pay for temporary accommodation, and many charities rely on a building to deliver services or earn hire income. Business interruption cover, where your policy includes it, is designed for that kind of loss. Our guide to <a href="/blog/charity-property-underinsurance-nz/">underinsured charity buildings</a> covers how to check a sum insured, and if you own an older masonry hall or church, see our article on <a href="/blog/earthquake-prone-building-changes-halls-churches/">the earthquake-prone building changes</a>.</p>

<h2>Get Your Property Cover Reviewed</h2>

<p>If your organisation owns both residential and community buildings, a specialist can check how each one is insured and where the gaps are. charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Natural Hazards Insurance Act 2023, sections 6, 8, 9 and 20; Natural Hazards Commission Toka Tū Ake, About NHCover and Make a new claim. Checked 15 November 2026.</em></p>
`,
  },
  {
    slug: "earthquake-prone-building-changes-halls-churches",
    title: "Earthquake-Prone Building Changes: What Hall and Church Owners Need to Know",
    excerpt: "The earthquake-prone building system is changing. What the 2026 amendment and MBIE's draft guidance mean for community halls and churches, deadlines and extensions, and your property insurance.",
    date: "2026-11-15",
    author: 'The CharityInsurance Crew',
    readTime: "6 min read",
    category: "Property Cover",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>For many churches, community trusts and clubs, an earthquake-prone building notice has been one of the largest liabilities on the balance sheet: a strengthening bill the organisation could not fund and a deadline it could not meet. The rules are now changing. Parliament has passed the Building (Earthquake-prone Buildings) Amendment Act 2026, and the Ministry of Business, Innovation and Employment (MBIE) is consulting on how the new system will work in practice. Here is what has changed, what has not, and what it means for your insurance.</p>

<h2>What Has Changed</h2>

<p>MBIE's <a href="https://www.mbie.govt.nz/about/news/have-your-say-on-draft-earthquake-prone-building-guidance" target="_blank" rel="noopener noreferrer">announcement of 27 October 2026</a> says the new system applies from 1 July 2027. Under it, only unreinforced masonry buildings and buildings three storeys or taller made of heavy materials can be designated as earthquake-prone, and the system applies only in medium and high seismic zones.</p>

<p>MBIE's <a href="https://www.mbie.govt.nz/dmsdocument/32708-draft-earthquake-prone-building-legislation-and-methodology-guidance-pdf" target="_blank" rel="noopener noreferrer">draft legislation and methodology guidance</a> adds detail:</p>

<ul>
<li>From 26 September 2026, earthquake-prone buildings in low seismic zones (Auckland, Northland and the Chatham Islands) ceased to be earthquake-prone. Councils must notify owners and remove those buildings from the register, and no new earthquake-prone buildings can be designated in those areas.</li>
<li>New Building Standard (%NBS) ratings will no longer be used to identify earthquake-prone buildings.</li>
<li>From 1 July 2027 councils must reassess existing earthquake-prone buildings. Buildings that fall outside the new categories lose their status, and those that remain in scope receive an updated notice setting out their category and remediation requirement.</li>
<li>Buildings newly designated as earthquake-prone in coastal Otago have a 25-year deadline.</li>
</ul>

<p>When the reform was first announced, MBIE's <a href="https://www.mbie.govt.nz/about/news/earthquake-prone-building-system-changes-announced" target="_blank" rel="noopener noreferrer">September 2025 announcement</a> estimated that about 55% of earthquake-prone buildings, around 2,900, would be removed from the system.</p>

<h2>What Remediation Looks Like Now</h2>

<p>The draft guidance replaces the single strengthening standard with requirements that depend on the building's category, height and location. They range from registering and signing the building with no deadline (for some one and two storey buildings outside urban centres), through securing unreinforced masonry facades, parapets and ornaments, to a targeted retrofit for larger buildings. Full or partial demolition also satisfies the requirement if it removes every part of the building that makes it earthquake-prone.</p>

<p>Two points are especially relevant to churches. The draft guidance notes that steeply pitched roofs, which are common in churches, can count as an extra storey, which can affect a building's category. And where a building is a heritage building, Heritage New Zealand must be given a copy of the earthquake-prone building notice.</p>

<h2>Deadlines and Extensions</h2>

<p>Deadlines still run from the date of the original notice, and the draft guidance states that existing deadlines do not change. Notices issued before 26 November 2024 received an automatic four-year extension under the earlier amendment. Under the new system, owners can apply for further extensions of up to 15 years in total. Councils decide whether to grant one and on what conditions, and the draft guidance lists the matters they must consider, including the ownership structure, the cost and complexity of the work, steps already taken and heritage status. For a volunteer-run trust with limited funds, that list is worth reading closely before applying.</p>

<p>The guidance is a draft. MBIE is consulting on it from 27 October to 4 December 2026 and plans formal consultation on secondary legislation in early 2027, so details may change before 1 July 2027.</p>

<h2>What It Means for Your Insurance</h2>

<p>Removing a building from the earthquake-prone register changes its legal status, not its construction. An unreinforced masonry hall in Auckland is the same building it was in August. Insurers make their own assessment of a building's risk, so do not assume that a change in status will change your terms or premium. Talk to your insurer or broker instead, and work through these points with them:</p>

<ul>
<li>If a notice is withdrawn, replaced or updated, tell your insurer and pass on any engineering assessment you hold. Check your policy wording for what it asks you to disclose.</li>
<li>Ask whether the sum insured allows for demolition, clearance and the cost of rebuilding to the standards that will apply at the time, rather than the building's market value.</li>
<li>If you go ahead with facade securing or a retrofit, check how your property and liability policies respond while contractors are on site, what the contractor's own insurance covers, and whether any conditions apply if the building is closed or unoccupied during the works.</li>
<li>If the board decides to demolish part or all of a building, check what happens to its insurance, and whether the organisation can keep running its activities elsewhere in the meantime.</li>
</ul>

<p>Decisions about strengthening, extensions and demolition are among the biggest a board will make, and they can be contested by members, congregations or heritage interests. Trustee liability cover is designed to respond to claims about governance decisions. See our guide to <a href="/blog/trustee-liability-charity-nz/">trustee liability</a> and our article on <a href="/blog/charity-property-underinsurance-nz/">underinsured charity buildings</a>. Community buildings are not covered by the Natural Hazards Commission, so our guide to <a href="/blog/natural-hazards-cover-charity-buildings/">natural hazards cover for charity buildings</a> is also worth a read.</p>

<h2>What to Do Now</h2>

<p>Find your current notice and any engineering reports, and note your deadline. Read MBIE's draft guidance and consider making a submission before 4 December 2026 if your building is affected. Watch for your council's updated notice after 1 July 2027. And put an insurance review on the agenda for the same board meeting where you discuss the building.</p>

<p>charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including owners of older halls and churches. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Ministry of Business, Innovation and Employment, Have your say on draft earthquake-prone building guidance (27 October 2026), Draft earthquake-prone building legislation and methodology guidance (version 0.1), and Earthquake-prone building system changes announced (29 September 2025). Checked 15 November 2026.</em></p>
`,
  },
  {
    slug: "op-shop-second-hand-goods-safety-rules",
    title: "Op Shops and Donated Goods: The Safety Rules for Second-Hand Sales",
    excerpt: "Cots, baby walkers, children's nightwear, toys and electrical appliances come with safety rules even when they are donated. What charity shops need to check, and where insurance fits.",
    date: "2026-12-01",
    author: 'The CharityInsurance Crew',
    readTime: "7 min read",
    category: "Risk Management",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>Op shops and charity shops run on donated goods, and most of what comes through the door is clothing, books and kitchenware that carries little risk. A small share of donations is different. A second-hand cot, a baby walker, a box of toddler toys or an old heater can injure someone if it is unsafe, and some of these items are covered by legal standards that apply whether the goods are new or used. Getting this right protects the people who buy from you, keeps the shop on the right side of the law and supports the organisation's insurance position if something does go wrong.</p>

<h2>Products With Safety Standards That Apply Second-Hand</h2>

<p>Product safety standards are set under the Fair Trading Act 1986 and enforced in the market by the Commerce Commission. Several of them expressly apply to second-hand goods. The Commerce Commission's guidance on <a href="https://www.comcom.govt.nz/consumers/dealing-with-typical-situations/selling-goods-privately/" target="_blank" rel="noopener noreferrer">selling goods privately</a> states that the second-hand products the product safety standards apply to are household cots, children's nightwear and baby walkers.</p>

<p>For each of these, the rules reach well beyond retailers:</p>

<ul>
<li>The Commission's <a href="https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/household-cots/" target="_blank" rel="noopener noreferrer">household cots guidance</a> says the standard applies to new and second-hand cots, and to retailers, importers, distributors, manufacturers and private sellers, including cots sold in a shop, at a garage sale or market, or online. Offering a cot for lease, rent or as a gift is also a type of supply. Folding cots, carry cots, cradles and bassinets are outside this standard, and antique or collectible cots are excluded only if they carry the prescribed warning label.</li>
<li>The <a href="https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/baby-walkers/" target="_blank" rel="noopener noreferrer">baby walkers guidance</a> says the standard applies to all new and second-hand baby walkers, including those sold at a shop, a garage sale, a market or online.</li>
<li>The <a href="https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/childrens-nightwear/" target="_blank" rel="noopener noreferrer">children's nightwear guidance</a> covers retailers selling new or used children's nightwear and individuals offering second-hand children's nightwear at markets or online. It warns that some older garments do not meet any of the design or flammability requirements of the standard.</li>
</ul>

<p>The cot standard is detailed. It sets bar spacing of between 50mm and 95mm, a maximum gap of 20mm between the mattress and the sides or ends, rules on fasteners and protrusions, and a ban on footholds a child could use to climb out. A volunteer sorting donations cannot easily confirm that an older cot meets all of these. The Commission's advice to suppliers is plain: if you have any concern about the safety of a cot, do not sell it.</p>

<h2>Toys for Under-Threes</h2>

<p>The children's toy standard applies to toys manufactured, designed, labelled or marketed for children up to and including 36 months of age, and is aimed at choking hazards: toys or parts small enough to be swallowed or inhaled, and battery compartments that are too easy to open. The Commission's <a href="https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/childrens-toys/" target="_blank" rel="noopener noreferrer">children's toys guidance</a> says the standard applies to anyone in trade who supplies new or second-hand toys, and does not apply to private sellers of second-hand toys. It also says a "not for children under 36 months" label cannot be used to avoid the rules for a toy that is clearly designed for an infant, such as a rattle.</p>

<p>Whether a particular op shop is "in trade" is a legal question, and the answer may depend on how the shop operates. The Commission's private-sales guidance gives an example of someone who is not in trade when reselling books bought for personal use, but who is in trade when selling jewellery made for sale. A charity shop that sells to the public every week is a long way from a one-off garage sale, so it makes sense to take advice rather than assume the toy rules do not apply. The simplest policy is to treat baby toys the same way as cots: if a volunteer cannot be confident a toy is safe, it does not go on the shelf.</p>

<h2>Banned Goods and Recalls</h2>

<p>Separately from the standards, the Minister of Commerce and Consumer Affairs can declare goods unsafe by notice. Product Safety's <a href="https://www.productsafety.govt.nz/for-businesses/making-sure-products-are-safe/unsafe-goods-notices" target="_blank" rel="noopener noreferrer">unsafe goods notices page</a> lists the current notices, which include candles and candlewicks containing lead, chainsaws without a chain brake, rubber and PVC hot water bottles that do not meet the required standards, some inclined infant sleep products, children's toys containing lead above the specified threshold, and small high-powered magnet sets. The Commission's private-sales guidance states that unsafe goods must not be sold second hand.</p>

<p>Penalties are significant. Product Safety's <a href="https://www.productsafety.govt.nz/for-businesses/making-sure-products-are-safe/mandatory-product-safety-standards" target="_blank" rel="noopener noreferrer">mandatory product safety standards page</a> states that supplying goods that do not comply with a product safety standard can lead to a fine of up to $200,000 for an individual or $600,000 for a company, and the unsafe goods notices page gives the same maximums. Donated goods can also be the subject of a recall, so it is worth checking the <a href="https://www.productsafety.govt.nz/recalls" target="_blank" rel="noopener noreferrer">Product Safety recalls list</a> when baby and nursery items come in.</p>

<h2>Second-Hand Electrical Appliances</h2>

<p>Electrical goods follow their own rules. WorkSafe's guidance on <a href="https://www.worksafe.govt.nz/topic-and-industry/electricity/appliances-and-fittings/second-hand-appliances/" target="_blank" rel="noopener noreferrer">second-hand appliances</a> refers to regulation 80 of the Electricity (Safety) Regulations 2010 and says a second-hand electrical appliance cannot be sold or used unless it meets certain fundamental safety requirements. It describes two ways to show this: the appliance has been inspected and tested and carries a non-reusable, non-metallic tag showing who did the inspection and test and when, or it has been made incapable of connection (for example by removing the cord or plug) and carries a conspicuous warning label. The Commerce Commission's private-sales guidance adds that second-hand electrical appliances must be safe even when sold by a private seller.</p>

<p>For many shops the practical options are to have donated appliances tested and tagged by a competent person before sale, to sell them disabled and labelled for parts, or to decline electrical donations altogether.</p>

<h2>Consumer Guarantees</h2>

<p>The Consumer Guarantees Act also matters. Consumer Protection's page on <a href="https://www.consumerprotection.govt.nz/general-help/common-consumer-issues/faulty-and-unsafe-products" target="_blank" rel="noopener noreferrer">faulty and unsafe products</a> says that when a business supplies a faulty or unsafe product, the customer can ask for it to be fixed under the Act, and that this applies to new or second-hand products. It also says private sales are not covered, that second-hand goods are more likely to show signs of use, and that a buyer who was specifically told about a fault when they bought the item cannot claim for that fault later. Clear labelling of known faults is good practice for any shop that sells used goods.</p>

<h2>Where Insurance Fits</h2>

<p>None of this replaces sorting, testing and a clear donations policy, but it affects how the shop should be insured. Points to raise with your insurer or broker include:</p>

<ul>
<li>Whether your public liability policy includes product liability for goods you sell, and whether it covers donated second-hand goods as well as new stock.</li>
<li>Whether the policy describes your retail activity accurately, including online sales, markets and pop-up stalls.</li>
<li>Whether statutory liability cover is in place and how it responds to an investigation under the Fair Trading Act. Ask specifically what it covers for fines and penalties, and what it covers for defence costs.</li>
<li>How volunteers who sort, test and price goods are covered, both for injury and as people acting on the organisation's behalf. Our guide to <a href="/blog/volunteer-insurance-nz-what-acc-doesnt-cover/">volunteer insurance and ACC</a> covers the gap.</li>
<li>Whether shop contents and stock are insured for their real replacement cost, including racking, fit-out and any donated stock you hold for sale.</li>
</ul>

<p>It also helps to write down a short donations policy covering which items the shop will not accept or will not sell, who checks baby and nursery items, how electrical items are handled, and how recalls are checked. Insurers often ask about risk management, and a written policy makes those conversations easier. If your shop runs as part of a wider fundraising programme, our guide to <a href="/blog/fundraising-food-stalls-food-act-rules/">food rules for fundraisers</a> covers the stalls that often run alongside it.</p>

<h2>Get Your Shop's Cover Reviewed</h2>

<p>charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including charities that run op shops and second-hand stores. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Commerce Commission, Selling goods privately and product safety standards guidance for household cots, baby walkers, children's nightwear and children's toys; Product Safety, Mandatory product safety standards, Unsafe goods notices and Recalls; WorkSafe, Second-hand appliances; Consumer Protection, Faulty and unsafe products. Checked 1 December 2026.</em></p>
`,
  },
  {
    slug: "holiday-programme-camp-insurance-oscar",
    title: "Running a Holiday Programme or Camp: Approvals, Checks and Insurance",
    excerpt: "OSCAR approval, Children's Act safety checks and the insurance questions to settle before your summer holiday programme or camp starts.",
    date: "2026-12-01",
    author: 'The CharityInsurance Crew',
    readTime: "6 min read",
    category: "Risk Management",
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1920&q=80",
    content: `
<p>The summer break is the busiest time of year for many community holiday programmes. Churches, sports clubs, community trusts, marae and youth groups run day programmes and camps so that children have somewhere safe to go while parents work. Some of these programmes are formally approved, others are informal, and their insurance often has not kept up with how they have grown. Before the first day of the programme is a good time to check approvals, people checks and cover.</p>

<h2>OSCAR Approval: What It Is and Who Needs It</h2>

<p>Out of School Care and Recreation (OSCAR) is the system for approving before school care, after school care, holiday programmes and camps. Te Kāhui Kāhu's <a href="https://tekahuikahu.govt.nz/resources/oscar" target="_blank" rel="noopener noreferrer">OSCAR resources page</a> describes OSCAR providers as delivering those services for children aged 5 to 13 who are enrolled and attending school, or up to 18 where the child is eligible for a Child Disability Allowance. It treats before school care, after school care, holiday programmes and camps as separate service types, and approved providers can apply to add a new site or service type.</p>

<p>Approval matters mainly because of funding. Te Kāhui Kāhu states that a provider must be approved to receive OSCAR subsidy payments or grant funding, and that it cannot give any assurances about OSCAR services delivered by organisations that are not approved. Work and Income's <a href="https://www.workandincome.govt.nz/providers/childcare-and-oscar/types-of-childcare-available" target="_blank" rel="noopener noreferrer">guide to childcare assistance</a> explains that the OSCAR Subsidy is available to eligible caregivers whose child attends an approved OSCAR programme for at least 3 hours a week, with up to 50 hours a week paid during school holidays. A programme without approval cannot offer families that support.</p>

<p>Te Kāhui Kāhu's <a href="https://tekahuikahu.govt.nz/accreditation/apply/index.html" target="_blank" rel="noopener noreferrer">accreditation application page</a> sets out the eligibility points. OSCAR programmes must receive income from parent or caregiver fees, operate between 6:30am and 7:00pm and be operational. Approval applies to each site, so a provider with several locations must list them all. Providers are approved under section 45 of the Social Security Regulations 2018. Where a programme runs camps or overnight stays outside those hours, Te Kāhui Kāhu also assesses it against the Outdoor Pursuits and Camp Programmes for Children and Young People specialist standard.</p>

<p>Timing is the practical issue for summer. Work and Income's <a href="https://www.workandincome.govt.nz/providers/childcare-and-oscar/oscar-provider-registration" target="_blank" rel="noopener noreferrer">provider registration page</a> says applying for accreditation takes at least 3 months, and that a programme must be accredited before it can register with Work and Income to receive subsidy payments. A group that has not started the process will not have approval in place for this summer, but can plan for the next holiday period.</p>

<h2>Grants and Their Conditions</h2>

<p>Approved providers may also be eligible for OSCAR provider grants. Work and Income's <a href="https://www.workandincome.govt.nz/providers/childcare-and-oscar/oscar-provider-grants" target="_blank" rel="noopener noreferrer">OSCAR provider grants page</a> notes that applications were closed when we checked. It lists the eligibility conditions, including that holiday programmes must run at least 30 hours a week with an average of at least 10 children a day, and must operate for at least 4 weeks a year, with at least 1 of those weeks in each school holiday period. Grant and contract conditions can include requirements about safety and insurance, so read any funding agreement alongside your policy.</p>

<h2>Safety Checking Under the Children's Act</h2>

<p>The Children's Act 2014 requires safety checks for some people who work with children. Oranga Tamariki's <a href="https://www.orangatamariki.govt.nz/working-with-children/childrens-act-requirements/safety-checking/" target="_blank" rel="noopener noreferrer">safety checking guidance</a> says organisations that receive government money to provide regulated services to tamariki must safety check anyone they pay to work with tamariki, and any unpaid volunteers who are volunteering as part of an educational or vocational training course. The roles it lists include providers of services approved under legislation to work with tamariki.</p>

<p>A safety check includes a police vet, confirmation of identity, an interview, a check of referees and any professional registrations, and a risk assessment, and it must be updated every 3 years. Oranga Tamariki states that the requirements do not apply to volunteers who are not volunteering as part of a training course, or to organisations that do not receive government funding. That does not mean volunteers should go unchecked. It means the organisation's own vetting policy decides how they are checked, and insurers will ask what that policy is.</p>

<h2>What Insurers Will Want to Know</h2>

<p>A holiday programme changes an organisation's risk profile, even if it only runs for a few weeks. Before the programme starts, tell your insurer or broker what you are doing and work through these questions:</p>

<ul>
<li>Is the programme described in your public liability policy? A policy arranged for a hall, a church service or a weekly club night may not contemplate full days of supervised care for other people's children.</li>
<li>How does your liability cover respond to abuse allegations? Some policies exclude them or apply a lower limit, and these claims can be made many years after the event, so the wording in force at the time matters.</li>
<li>Are trips, swimming, water activities, overnight camps and any outdoor pursuits covered, and do any need to be declared or approved first? If you use an external activity provider, check what their insurance covers and what yours still needs to cover.</li>
<li>If you are using a school, hall or marae under a hire agreement, what liability limit and indemnities does the agreement require from you? Our guide to <a href="/blog/hiring-out-community-hall-insurance/">hall hire and insurance</a> looks at the same agreements from the owner's side.</li>
<li>How are staff and volunteers covered for injury, and how are volunteer drivers covered if they use their own cars? See our guides to <a href="/blog/volunteer-insurance-nz-what-acc-doesnt-cover/">volunteer insurance and ACC</a> and <a href="/blog/volunteer-drivers-own-cars-insurance/">volunteer drivers</a>.</li>
<li>How is children's personal information protected? Enrolment forms often hold medical details, custody arrangements and emergency contacts, and a lost laptop or hacked booking system is a privacy incident. Our article on <a href="/blog/nz-charity-privacy-breach-what-to-do/">privacy breaches</a> explains the reporting rules.</li>
<li>If the programme is run by the organisation's board or committee, does your trustee liability cover respond to claims about governance decisions such as staffing, vetting and supervision ratios?</li>
</ul>

<p>Health and safety duties also apply to programmes with paid staff and volunteer workers. Our article on <a href="/blog/health-and-safety-law-changes-volunteer-groups/">health and safety law for volunteer groups</a> covers how those duties work for community organisations.</p>

<h2>A Short Pre-Programme Checklist</h2>

<ul>
<li>Confirm whether the programme is OSCAR approved, and if not, whether you want to apply for future holiday periods.</li>
<li>Confirm which people need Children's Act safety checks and that they are current, and record how volunteers are vetted.</li>
<li>Write down supervision ratios, sign-in and collection procedures, and an emergency plan for each venue and trip.</li>
<li>Send your insurer a description of the programme, including activities, venues, transport and numbers.</li>
<li>Read every hire agreement and funding agreement for insurance and indemnity clauses.</li>
</ul>

<h2>Get Your Programme Covered</h2>

<p>charityinsurance.co.nz passes enquiries to Registered Financial Service Providers who place cover for not-for-profit organisations, including churches, clubs and trusts that run holiday programmes and camps. Get a Quote and a specialist will be in touch within one business day.</p>

<p><em>Sources: Te Kāhui Kāhu, OSCAR resources and Gaining accreditation or approval; Work and Income, Types of childcare assistance available, Register as an approved OSCAR provider and OSCAR provider grants; Oranga Tamariki, Safety checking. Checked 1 December 2026.</em></p>
`,
  },
];
