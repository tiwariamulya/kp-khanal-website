// All website text lives in this file. Every item has Nepali (ne) and English (en).

export type Lang = "ne" | "en"
export type Text = { ne: string; en: string }
const t = (ne: string, en: string): Text => ({ ne, en })

export const site = {
  name: t("केपी खनाल", "KP Khanal"),
  email: "office@kpkhanal.com",
  phone: "+977-1-4XXXXXX", // TODO: replace with the real office number
  address: "Constituency Office, Kailali-2, Sudurpashchim Province, Nepal",
  scholarshipUrl: "https://mpscholarship.kpkhanal.com/",
  // Forms: set NEXT_PUBLIC_FORM_ENDPOINT to a form service URL (Formspree, Getform, your own API).
  // When it is empty, forms open the visitor's email app with the message filled in.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
}

export const socials = [
  { id: "facebook", label: "Facebook", url: "https://facebook.com/kepikhanal1" },
  { id: "instagram", label: "Instagram", url: "https://instagram.com/kepikhanal1" },
  { id: "x", label: "X (Twitter)", url: "https://x.com/kepikhanal1" },
  { id: "youtube", label: "YouTube", url: "https://youtube.com/kepikhanal" },
  { id: "tiktok", label: "TikTok", url: "https://tiktok.com/kepikhanal" },
] as const

export const nav = [
  { href: "/", label: t("होमपेज", "Home") },
  { href: "/about", label: t("बारेमा", "About") },
  { href: "/priorities", label: t("प्राथमिकता", "Priorities") },
  { href: "/timeline", label: t("समयरेखा", "Timeline") },
  { href: "/news", label: t("समाचार", "News") },
  { href: "/gallery", label: t("ग्यालेरी", "Gallery") },
  { href: "/videos", label: t("भिडियो", "Videos") },
  { href: "/schedule", label: t("तालिका", "Schedule") },
  { href: "/awards", label: t("पुरस्कार", "Awards") },
  { href: "/social", label: t("सामाजिक सञ्जाल", "Social") },
  { href: "/get-involved", label: t("सहभागी हुनुहोस्", "Get Involved") },
  { href: "/contact", label: t("सम्पर्क", "Contact") },
]

export const ui = {
  requestMeeting: t("भेटघाट अनुरोध गर्नुहोस्", "Request a Meeting"),
  requestMeetingShort: t("भेटघाट अनुरोध", "Request Meeting"),
  search: t("खोज्नुहोस्", "Search"),
  searchPlaceholder: t("समाचार र अपडेट खोज्नुहोस्", "Search news & updates"),
  openMenu: t("मेनु खोल्नुहोस्", "Open menu"),
  switchLang: t("अंग्रेजीमा बदल्नुहोस्", "Switch to Nepali"),
  langCode: t("नेप", "EN"),
  contact: t("सम्पर्क", "Contact"),
  viewAll: t("सबै हेर्नुहोस्", "View all"),
  read: t("पढ्नुहोस्", "Read"),
  readPosition: t("पूरा धारणा पढ्नुहोस्", "Read the full position"),
  emailUs: t("हामीलाई इमेल गर्नुहोस्", "Email us"),
  callUs: t("हामीलाई फोन गर्नुहोस्", "Call us"),
  rights: t("सर्वाधिकार सुरक्षित।", "All rights reserved."),
  noResults: t("कुनै समाचार भेटिएन।", "No news found."),
  resultsFor: t("खोजी नतिजा:", "Results for:"),
  clear: t("हटाउनुहोस्", "Clear"),
  close: t("बन्द गर्नुहोस्", "Close"),
}

export const home = {
  badge: t("सांसद · कैलाली-२", "Member of Parliament · Kailali-2"),
  intro: t(
    "केपी खनाल राष्ट्रिय स्वतन्त्र पार्टी (रास्वपा) का केन्द्रीय सदस्य र कैलाली क्षेत्र नं. २ बाट निर्वाचित सांसद हुन्। मुख्यधारा राजनीतिमा प्रवेश गर्नुअघि उहाँले नेपालका सबैभन्दा कान्छा सामाजिक अभियन्ताहरूमध्ये एकको रूपमा राष्ट्रव्यापी काम गर्नुभयो र सामाजिक रूपान्तरणका विभिन्न अभियानहरूको नेतृत्व गर्नुभयो।",
    "KP Khanal is a central member of the Rastriya Swatantra Party (RSP) and an elected Member of Parliament from Kailali–2. Before entering mainstream politics, he worked nationwide as one of Nepal's youngest social activists, leading various initiatives for social transformation.",
  ),
  stats: [
    { value: 26, suffix: "", label: t("वर्षको उमेर", "Years Old") },
    { value: 40, suffix: "+", label: t("सञ्चालित राष्ट्रिय अभियानहरू", "National Campaigns Led") },
    { value: 50, suffix: "K+", label: t("परिचालित स्वयंसेवकहरू", "Volunteers Mobilized") },
    { value: 50, suffix: "+", label: t("प्रतिष्ठित पुरस्कारहरू", "Prestigious Awards") },
  ],
  who: {
    eyebrow: t("केपी खनाल को हुन्", "Who Is KP Khanal"),
    title: t("सामाजिक अभियानदेखि सार्वजनिक नेतृत्वसम्म", "From Social Change to Public Service"),
    link: t("उहाँको पूरा कथा पढ्नुहोस्", "Read his full story"),
    cards: [
      { icon: "graduation", title: t("सांसद छात्रवृत्ति कार्यक्रम", "MP Scholarship Program"), text: t("कैलाली-२ भरका विद्यार्थीहरूका लागी सीधा छात्रवृत्ति पहुँच।", "Direct scholarship access for students across Kailali-2.") },
      { icon: "pin", title: t("मैना देवी फाउन्डेशन", "Maina Devi Foundation"), text: t("बाजुरामा बालबालिकालाई सहयोग गर्ने विद्यालय र अनाथालय।", "School and orphanage supporting children in Bajura.") },
      { icon: "calendar", title: t("क्लिन कास्थमण्डप अभियान", "Clean Kasthamandap Campaign"), text: t("नेपालभरि नदी र सार्वजनिक स्थल सफाइको लगभग एक दशक लामो स्वयंसेवी अभियान।", "Nearly a decade of volunteer-led river and public-space cleanups across Nepal.") },
    ],
  },
  agenda: {
    eyebrow: t("विधायिक एजेन्डा", "Legislative Agenda"),
    title: t("केपी खनालले लडेका मुद्दाहरू", "What KP Khanal is fighting for"),
    text: t("दुई दशकको जमिनी तहको संगठन र मतदातासँगको सिधा सम्पर्कले आकार दिएका चार प्राथमिकताहरू।", "Four priorities shaped by two decades of grassroots organizing and direct constituent contact."),
    link: t("सबै प्राथमिकता हेर्नुहोस्", "View all priorities"),
  },
  awardsLink: t("सबै पुरस्कार हेर्नुहोस्", "View all awards"),
  events: {
    eyebrow: t("उहाँलाई कहाँ भेट्ने", "Where to Find Him"),
    title: t("आगामी कार्यक्रमहरू", "Upcoming events"),
    link: t("पूरा तालिका हेर्नुहोस्", "View full schedule"),
  },
  galleryTitle: t("फोटो ग्यालेरी", "Photo Gallery"),
  videoTitle: t("भिडियो लाइब्रेरी", "Video Library"),
  newsTitle: t("ताजा समाचार", "Latest news"),
  cta: {
    title: t("परिवर्तनको हिस्सा बन्नुहोस्", "Be Part of the Change"),
    text: t(
      "नेपालमा सुशासन, वातावरणीय सुधार, र युवा-सशक्त राजनीतिक रूपान्तरणको लक्ष्यमा केपी खनाल र राष्ट्रिय स्वतन्त्र पार्टीसँग सामेल हुनुहोस्।",
      "Join KP Khanal and the Rastriya Swatantra Party's mission for good governance, environmental reform, and youth-powered political transformation in Nepal.",
    ),
    primary: t("सहभागी हुनुहोस्", "Get Involved"),
    secondary: t("थप जानुहोस्", "Learn More"),
  },
}

export const bio = [
  t(
    "केपी खनाल राष्ट्रिय स्वतन्त्र पार्टी (रास्वपा) का केन्द्रीय सदस्य र कैलाली निर्वाचन क्षेत्र नं. २ का सांसद हुन्। जमिनी तहको सामाजिक सक्रियतादेखि राष्ट्रिय पदसम्म उठेका उहाँले दुई दशकभन्दा बढी समय समुदाय संगठन, कल्याणकारी पहल स्थापना, र नेपालको संघीय संसदमा संस्थागत सुधारका लागि दबाब दिने काममा बिताउनुभएको छ।",
    "KP Khanal is a Central Member of the Rastriya Swatantra Party (RSP) and the Member of Parliament for Kailali Constituency No. 2. Rising from grassroots social activism to national office, he has spent over two decades organizing communities, founding welfare initiatives, and pressing for institutional reform in Nepal's federal parliament.",
  ),
  t(
    "निर्वाचित राजनीतिमा प्रवेश गर्नुअघि नै, केपीले मैना देवी फाउन्डेशन स्थापना गरी बाजुरामा विद्यालय र अनाथालय सञ्चालन गर्दै नेपालका सबैभन्दा दरिलो जमिनी तहका आयोजकहरूमध्ये एकको पहिचान बनाउनुभयो, र पछि क्लिन कास्थमण्डप अभियान सुरु गर्नुभयो, जसले देशभरि नदी र सार्वजनिक स्थल सफाइका लागि हजारौं स्वयंसेवकहरूलाई परिचालन गरेको छ।",
    "Long before entering electoral politics, KP built a reputation as one of Nepal's most persistent grassroots organizers — founding the Maina Devi Foundation to run a school and orphanage in Bajura, and later launching the Clean Kasthamandap campaign, which has mobilized tens of thousands of volunteers for river and public-space cleanups across the country.",
  ),
  t(
    "संस्थागत सुधार र भ्रष्टाचारविरोधी राजनीतिको एजेन्डाबाट प्रभावित भई, २०२२ मा उहाँ नवगठित राष्ट्रिय स्वतन्त्र पार्टी (रास्वपा) मा केन्द्रीय सदस्यको रूपमा सामेल हुनुभयो र कैलाली निर्वाचन क्षेत्र नं. २ बाट सांसदमा निर्वाचित हुनुभयो। संसदमा, उहाँले खरिद पारदर्शिता, वातावरणीय नीति, र युवा राजनीतिक सहभागिताका मार्गहरू विस्तार गर्नमा केन्द्रित रहनुभएको छ।",
    "In 2022, drawn by its platform of institutional reform and anti-corruption politics, he joined the newly formed Rastriya Swatantra Party (RSP) as a Central Member and won election as Member of Parliament for Kailali Constituency No. 2. In Parliament, he has focused on procurement transparency, environmental policy, and expanding pathways for youth political participation.",
  ),
]

export const about = {
  badge: t("बारेमा", "About"),
  title: t("केपी खनालको कथा", "The Story of KP Khanal"),
  text: t("जमिनी तहको सामाजिक सक्रियतादेखि नेपालको संघीय संसदसम्म — दुई दशकको संगठन, सेवा र सुधार।", "From grassroots social activism to the federal parliament of Nepal — two decades of organizing, service, and reform."),
  caption: t("संसद अधिवेशनमा", "In parliamentary session"),
  bioTitle: t("सेवामा आधारित जीवनी", "A biography rooted in service"),
  values: [
    { icon: "scale", title: t("पारदर्शिता पहिले", "Transparency First"), text: t("हरेक निर्वाचन क्षेत्र विकास कोष र विधायिक मतदान त्यसले सेवा गर्ने जनतालाई देखिनुपर्छ।", "Every constituency development fund and legislative vote should be visible to the public it serves.") },
    { icon: "handshake", title: t("राजनीतिभन्दा समुदाय अगाडि", "Community Before Politics"), text: t("मैना देवी फाउन्डेशन र क्लिन कास्थमण्डप अभियान निर्वाचित पदभन्दा पहिले नै सुरु भएका थिए — सेवा नै आधार हो, उपउत्पादन होइन।", "The Maina Devi Foundation and Clean Kasthamandap campaign came before elected office — service is the foundation, not the byproduct.") },
    { icon: "target", title: t("युवा-नेतृत्वको परिवर्तन", "Youth-Led Change"), text: t("वास्तविक सुधारका लागि आयोजन गर्ने शक्ति नयाँ पुस्तालाई हस्तान्तरण गर्न आवश्यक छ, केवल उनीहरूका नाममा बोल्नु मात्र पर्याप्त छैन।", "Real reform requires handing organizing power to the next generation, not just speaking on their behalf.") },
  ],
  journey: t("यात्रा", "Journey"),
  milestones: t("यात्राका उपलब्धिहरू", "Milestones along the way"),
}

export const timelinePage = {
  title: t("समयरेखा", "Timeline"),
  text: t("सक्रियता, सेवा र सार्वजनिक पदको दुई दशक — पल पल का सफलताहरू।", "Two decades of activism, service, and public office — milestone by milestone."),
}

export const timeline = [
  { year: "2000", title: t("प्रारम्भिक सामाजिक सक्रियता", "Early Social Activism"), text: t("सानै उमेरमा केपीले सुदूरपश्चिम प्रदेशमा सामुदायिक सफाइ अभियान र युवा समूहहरू आयोजना गर्न थाल्नुभयो, जसले उहाँलाई नेपालका सबैभन्दा कान्छा सामाजिक अभियन्ताहरूमध्ये एकको रूपमा प्रारम्भिक पहिचान दियो।", "At a young age, KP began organizing community clean-up drives and youth groups in Sudurpashchim Province, earning early recognition as one of Nepal's youngest social activists.") },
  { year: "2010", title: t("मैना देवी फाउन्डेशनको स्थापना", "Founding the Maina Devi Foundation"), text: t("गरिबी र विस्थापनबाट प्रभावित बालबालिकालाई सहयोग गर्न बाजुरामा विद्यालय र अनाथालय निर्माण गर्दै मैना देवी फाउन्डेशन स्थापना गर्नुभयो।", "Established the Maina Devi Foundation, building a school and orphanage in Bajura to support children affected by poverty and displacement.") },
  { year: "2015", title: t("क्लिन कास्थमण्डप अभियान", "Clean Kasthamandap Campaign"), text: t("काठमाडौं उपत्यका र अन्य क्षेत्रमा नदी र सार्वजनिक स्थल सफाइका लागि हजारौं स्वयंसेवक परिचालन गर्दै क्लिन कास्थमण्डप अभियान सुरु गर्नुभयो।", "Launched the Clean Kasthamandap campaign, mobilizing thousands of volunteers for river and public-space cleanups across the Kathmandu Valley and beyond.") },
  { year: "2021", title: t("राष्ट्रिय मान्यता", "National Recognition"), text: t("दुई दशकको सामुदायिक कामका लागि नेपालका राष्ट्रपतिबाट जन सेवा श्री मेडल र नेपाल सरकारबाट राष्ट्रिय सामाजिक कल्याण पुरस्कार प्राप्त गर्नुभयो।", "Received the Jana Sewa Shree Medal from the President of Nepal and the National Social Welfare Award from the Government of Nepal for two decades of community work.") },
  { year: "2022", title: t("राष्ट्रिय स्वतन्त्र पार्टीमा प्रवेश", "Entry into Rastriya Swatantra Party"), text: t("नवगठित राष्ट्रिय स्वतन्त्र पार्टी (रास्वपा) मा सामेल हुनुभयो, संस्थागत सुधार र भ्रष्टाचार विरोधी राजनीतिको यसको एजेन्डाबाट आकर्षित भएर, र केन्द्रीय सदस्य नियुक्त हुनुभयो।", "Joined the newly formed Rastriya Swatantra Party (RSP), drawn to its platform of institutional reform and anti-corruption politics, and was named a Central Member.") },
  { year: "2022", title: t("संसदमा निर्वाचित", "Elected to Parliament"), text: t("कैलाली निर्वाचन क्षेत्र नं. २ का सांसदको रूपमा निर्वाचन जित्नुभयो, संघीय पदमा दुई दशकको जमिनी तहको संगठन अनुभव ल्याउँदै।", "Won election as Member of Parliament for Kailali Constituency No. 2, bringing two decades of grassroots organizing experience to federal office.") },
  { year: "2024", title: t("निरन्तर विधायिक काम", "Ongoing Legislative Work"), text: t("संसदको सदन र रास्वपा नेतृत्वबाट सुशासन-सुधार कानून, वातावरणीय नीति, र युवा-सहभागिता पहलहरूलाई निरन्तर अगाडि बढाउँदै हुनुहुन्छ।", "Continues to push governance-reform legislation, environmental policy, and youth-participation initiatives from the floor of Parliament and within RSP leadership.") },
]

export const prioritiesPage = {
  title: t("चार प्राथमिकता, जवाफदेहिताको एक मापदण्ड", "Four priorities, one standard for accountability"),
  text: t("तलका हरेक प्राथमिकताले समुदाय आयोजन, अभियान सञ्चालन, र अब संसद भित्रबाट कानुन निर्माणको प्रत्यक्ष अनुभवलाई झल्काउँछ।", "Each priority below reflects direct experience organizing communities, running campaigns, and now legislating from within Parliament."),
  problem: t("समस्या", "The Problem"),
  position: t("उहाँको धारणा", "His Position"),
  actions: t("गरिएका कार्यहरू", "Actions Taken"),
  progress: t("विधायिक प्रगति", "Legislative Progress"),
}

export const priorities = [
  {
    id: "good-governance",
    icon: "landmark",
    title: t("सुशासन र संस्थागत सुधार", "Good Governance & Institutional Reform"),
    summary: t("सार्वजनिक संस्थाहरूमा पारदर्शिता, जवाफदेहिता र भ्रष्टाचार विरोधी सुरक्षा उपायहरू मजबुत बनाउँदै।", "Strengthening transparency, accountability, and anti-corruption safeguards across public institutions."),
    problem: t("अपारदर्शी खरिद प्रक्रिया, कमजोर अनुगमन, र भ्रष्टाचार विरोधी कानूनको असंगत कार्यान्वयनका कारण संघीय र स्थानीय संस्थाहरूमा सार्वजनिक विश्वास घटेको छ।", "Public trust in federal and local institutions has eroded due to opaque procurement, weak oversight, and inconsistent enforcement of anti-corruption law."),
    position: t("केपीको विश्वास छ कि दिगो सुधार पारदर्शी बजेट, डिजिटाइज्ड सार्वजनिक अभिलेख, र दलगत दबाबबाट मुक्त सशक्त अनुगमन समितिबाट सुरु हुन्छ।", "KP believes durable reform starts with transparent budgeting, digitized public records, and empowered oversight committees that are insulated from party pressure."),
    actions: [
      t("सार्वजनिक खरिद पारदर्शिताका बारेमा संसदमा प्रश्नहरू राख्नुभयो", "Tabled parliamentary questions on public procurement transparency"),
      t("निर्वाचन क्षेत्र विकास कोष रिपोर्टिङ डिजिटाइजेसन विधेयकको सह-प्रस्तावक बन्नुभयो", "Co-sponsored a digitization bill for constituency development fund reporting"),
      t("कैलाली-२ मा नागरिक समाज निगरानी समूहहरूसँग सार्वजनिक सुनुवाइ आयोजना गर्नुभयो", "Convened public hearings with civil-society watchdogs in Kailali-2"),
    ],
    done: 2,
    steps: [t("विधेयक तर्जुमा भयो", "Bill drafted"), t("समिति समीक्षा", "Committee review"), t("सदनमा छलफल", "Floor debate"), t("पारित भयो", "Passed")],
  },
  {
    id: "environmental-policy",
    icon: "leaf",
    title: t("वातावरणीय नीति र जलवायु कार्य", "Environmental Policy & Climate Action"),
    summary: t("नदी सफाई, सहरी फोहोर व्यवस्थापन सुधार, र जोखिममा रहेका समुदायहरूका लागि जलवायु-सहनशील पूर्वाधार अगाडि बढाउँदै।", "Advancing river-basin cleanup, urban waste reform, and climate-resilient infrastructure for vulnerable communities."),
    problem: t("नेपालका नदी र सार्वजनिक स्थलहरूमा प्रदूषण बढ्दो छ भने जलवायु सङ्कटले न्यून भूभाग र डुबान प्रभावित समुदायहरूलाई थप जोखिममा पारेको छ।", "Nepal's rivers and public spaces face mounting pollution while climate shocks increasingly threaten low-lying and flood-prone communities."),
    position: t("केपी क्लिन कास्थमण्डप मोडेल — समुदाय-नेतृत्वको सफाइलाई फोहोर व्यवस्थापन निकायहरूमा नीतिगत दबाबसँग जोडेर — राष्ट्रव्यापी दोहोर्याउने कुरा समर्थन गर्नुहुन्छ।", "KP champions the Clean Kasthamandap model — community-led cleanup paired with policy pressure on waste management authorities — replicated nationwide."),
    actions: [
      t("क्लिन कास्थमण्डप नदी र सार्वजनिक स्थल सफाइ अभियान स्थापना र विस्तार गर्नुभयो", "Founded and scaled the Clean Kasthamandap river and public-space cleanup campaign"),
      t("सुदूरपश्चिम प्रदेशभरि स्वयंसेवक-नेतृत्वको रोपाइ अभियानहरू आयोजना गर्नुभयो", "Organized volunteer-led tree-planting drives across Sudurpashchim Province"),
      t("नगरपालिका फोहोर पृथकीकरण नियमहरू मजबुत बनाउन दबाब दिनुभयो", "Pushed for stronger municipal waste segregation ordinances"),
    ],
    done: 3,
    steps: [t("पायलट अभियान", "Pilot campaign"), t("प्रादेशिक विस्तार", "Provincial rollout"), t("राष्ट्रिय नीति प्रस्ताव", "National policy proposal"), t("अपनाइयो", "Adopted")],
  },
  {
    id: "youth-empowerment",
    icon: "users",
    title: t("युवा सशक्तिकरण र राजनीतिक सहभागिता", "Youth Empowerment & Political Participation"),
    summary: t("नागरिक जीवन, पार्टी संरचना, र निर्वाचित पदमा नेतृत्व गर्न युवा नेपालीहरूका लागि साँचो बाटो खोल्दै।", "Opening real pathways for young Nepalis to lead — in civic life, in party structures, and in elected office."),
    problem: t("देशको जनसांख्यिक बहुमत र सबैभन्दा सक्रिय नागरिक आयोजक भए पनि युवा नेपालीहरू निर्णय प्रक्रियामा कम प्रतिनिधित्व रहेका छन्।", "Young Nepalis remain underrepresented in decision-making despite being the country's demographic majority and its most active civic organizers."),
    position: t("केपी तर्क गर्नुहुन्छ कि युवा सहभागिता प्रतीकात्मक सिटभन्दा बढी — मेन्टरशिप, युवा पंख नेतृत्व मार्ग, र पहिलो पटकका उम्मेदवारका लागि समर्थनतर्फ जानुपर्छ।", "KP argues that youth participation must move beyond token seats — toward mentorship pipelines, youth-wing leadership tracks, and first-time-candidate support."),
    actions: [
      t("राष्ट्रिय अभियानहरूमा ५०,०००+ स्वयंसेवक परिचालन गर्नुभयो, धेरै पहिलो पटकका नागरिक सहभागी", "Mobilized 50,000+ volunteers across national campaigns, many first-time civic participants"),
      t("सुदूरपश्चिम प्रदेशमा रास्वपा युवा पंख आयोजकहरूलाई मेन्टरशिप दिनुभयो", "Mentored RSP youth-wing organizers in Sudurpashchim Province"),
      t("पहिलो पटकका उम्मेदवारीका संरचनागत बाधाहरू घटाउन वकालत गर्नुभयो", "Advocated for lowering structural barriers to first-time candidacy"),
    ],
    done: 2,
    steps: [t("मेन्टरशिप कार्यक्रम सुरु भयो", "Mentorship program launched"), t("युवा पंख शाखाहरू विस्तार भयो", "Youth-wing chapters expanded"), t("उम्मेदवार समर्थन संरचना", "Candidate support framework"), t("अपनाइयो", "Adopted")],
  },
  {
    id: "digital-nepal",
    icon: "cpu",
    title: t("शिक्षा र डिजिटल नेपाल", "Education & Digital Nepal"),
    summary: t("भूगोल वा आयस्तरले अवसर सीमित नहुने गरी छात्रवृत्ति पहुँच र डिजिटल साक्षरता विस्तार गर्दै।", "Expanding scholarship access and digital literacy so opportunity is not limited by geography or income."),
    problem: t("कैलाली-२ जस्ता दूरदराजका निर्वाचन क्षेत्रका विद्यार्थीहरूले छात्रवृत्ति, डिजिटल उपकरण, र गुणस्तरीय माध्यमिक शिक्षामा असमान पहुँचको सामना गर्छन्।", "Students in remote constituencies like Kailali-2 face uneven access to scholarships, digital tools, and quality secondary education."),
    position: t("केपी सीधा छात्रवृत्ति पहुँच, सार्वजनिक विद्यालयका लागि डिजिटल-साक्षरता प्रशिक्षण, र निर्वाचन क्षेत्रका कक्षाकोठाका लागि पूर्वाधार लगानी समर्थन गर्नुहुन्छ।", "KP supports direct scholarship access, digital-literacy training for public schools, and infrastructure investment for constituency classrooms."),
    actions: [
      t("कैलाली-२ भरका विद्यार्थीहरूका लागि सांसद छात्रवृत्ति कार्यक्रम सञ्चालन गर्नुहुन्छ", "Runs the MP Scholarship Program for students across Kailali-2"),
      t("बाजुरामा मैना देवी फाउन्डेशन विद्यालय र अनाथालयलाई समर्थन गर्नुहुन्छ", "Supports the Maina Devi Foundation school and orphanage in Bajura"),
      t("विद्यालय डिजिटाइजेसनसँग जोडिएको ग्रामीण ब्रॉडब्यान्ड पहुँच विस्तारका लागि वकालत गर्नुभयो", "Advocated for expanded rural broadband access tied to school digitization"),
    ],
    done: 2,
    steps: [t("छात्रवृत्ति कार्यक्रम सुरु भयो", "Scholarship program launched"), t("विद्यालय डिजिटाइजेसन पायलट", "School digitization pilot"), t("प्रदेशव्यापी विस्तार", "Province-wide expansion"), t("अपनाइयो", "Adopted")],
  },
]

export const awardsPage = {
  badge: t("मान्यता", "Recognition"),
  title: t("पुरस्कार र सम्मान", "Awards & Honors"),
  text: t("दुई दशकको सार्वजनिक र सामाजिक सेवाका लागि राष्ट्रिय र अन्तर्राष्ट्रिय मान्यता।", "National and international recognition for two decades of public and social service."),
}

export const awards = [
  { year: "2021", title: t("जन सेवा श्री मेडल", "Jana Sewa Shree Medal"), by: t("नेपालका राष्ट्रपति", "President of Nepal"), text: t("सुदूरपश्चिम प्रदेशभरि दुई दशकको निरन्तर सार्वजनिक र सामाजिक सेवाका लागि प्रदान गरिएको।", "Awarded for two decades of sustained public and social service across Sudurpashchim Province.") },
  { year: "2021", title: t("राष्ट्रिय सामाजिक कल्याण पुरस्कार", "National Social Welfare Award"), by: t("नेपाल सरकार", "Government of Nepal"), text: t("मैना देवी फाउन्डेशन र यसका सामुदायिक कल्याण कार्यक्रमहरू स्थापना र विस्तार गरेकोमा मान्यता प्राप्त।", "Recognized for founding and scaling the Maina Devi Foundation and its community welfare programs.") },
  { year: "2021", title: t("उत्कृष्ट सामाजिक कार्यकर्ता पुरस्कार", "Best Social Worker Award"), by: t("दुबई, संयुक्त अरब इमिरेट्स", "Dubai, UAE"), text: t("सीमापार मानवीय र सामुदायिक-विकास योगदानका लागि अन्तर्राष्ट्रिय रूपमा सम्मानित।", "Honored internationally for cross-border humanitarian and community-development contributions.") },
  { year: "2020", title: t("राष्ट्रिय युवा आइकन पुरस्कार", "National Youth Icon Award"), by: t("राइजिङ ट्विङ्कल फाउन्डेशन, भारत", "Rising Twinkle Foundation, India"), text: t("दक्षिण एशियाली नागरिक र सामाजिक सक्रियतामा अग्रणी युवा स्वरको रूपमा मान्यता प्राप्त।", "Recognized as a leading young voice in South Asian civic and social activism.") },
  { year: "2020", title: t("युवा आइकन पुरस्कार", "Youth Icon Award"), by: t("ट्विङ्कल फाउन्डेशन, भारत", "Twinkle Foundation, India"), text: t("ठूला राष्ट्रिय अभियानहरूमा युवा स्वयंसेवक परिचालन गरेकोमा प्रदान गरिएको।", "Awarded for mobilizing youth volunteers across large-scale national campaigns.") },
  { year: "2024", title: t("यङ अचिभर पुरस्कार", "Young Achiever Award"), by: t("थाइलैन्ड", "Thailand"), text: t("युवा सशक्तिकरण र वातावरणीय अभियानमा निरन्तर नेतृत्वका लागि मान्यता प्राप्त।", "Recognized for continued leadership in youth empowerment and environmental campaigns.") },
]

export const schedulePage = {
  badge: t("उहाँलाई कहाँ भेट्ने", "Where to Find Him"),
  title: t("तालिका", "Schedule"),
  text: t("आगामी र विगतका सार्वजनिक कार्यक्रम, निर्वाचन क्षेत्र भ्रमण र अभियान गतिविधिहरू।", "Upcoming and past public events, constituency visits, and campaign activities."),
  upcoming: t("आगामी", "Upcoming"),
  past: t("विगत", "Past"),
}

const types = {
  visit: t("निर्वाचन क्षेत्र भ्रमण", "Constituency Visit"),
  campaign: t("अभियान", "Campaign"),
  party: t("पार्टी कार्यक्रम", "Party Event"),
  foundation: t("फाउन्डेशन कार्यक्रम", "Foundation Event"),
}

export type EventItem = { type: Text; date: string; title: Text; text?: Text; place: Text }

export const upcomingEvents: EventItem[] = [
  { type: types.visit, date: "Sep 28, 2026", title: t("निर्वाचन क्षेत्र सार्वजनिक भेला — कैलाली-२", "Constituency Town Hall — Kailali-2"), text: t("मतदाताका चिन्ता सुन्न र विधायिक अपडेट साझा गर्न खुला सार्वजनिक भेला।", "Open town hall session to hear constituent concerns and share legislative updates."), place: t("टिकापुर नगर हल, कैलाली", "Tikapur Municipal Hall, Kailali") },
  { type: types.campaign, date: "Oct 6, 2026", title: t("क्लिन कास्थमण्डप सफाइ अभियान", "Clean Kasthamandap Cleanup Drive"), text: t("जारी क्लिन कास्थमण्डप पहलको अंशको रूपमा स्वयंसेवक-नेतृत्वको सफाइ अभियान।", "Volunteer-led cleanup drive as part of the ongoing Clean Kasthamandap initiative."), place: t("बागमती नदी किनार, काठमाडौं", "Bagmati Riverbank, Kathmandu") },
  { type: types.party, date: "Oct 15, 2026", title: t("रास्वपा युवा पंख नेतृत्व शिखर सम्मेलन", "RSP Youth Wing Leadership Summit"), text: t("प्रदेशभरका रास्वपा युवा-पंख शाखाहरूका लागि मेन्टरशिप र संगठन शिखर सम्मेलन।", "Mentorship and organizing summit for RSP youth-wing chapters across the province."), place: t("धनगढी, सुदूरपश्चिम प्रदेश", "Dhangadhi, Sudurpashchim Province") },
  { type: types.foundation, date: "Nov 2, 2026", title: t("मैना देवी फाउन्डेशन वार्षिक दिवस", "Maina Devi Foundation Annual Day"), text: t("बाजुरा विद्यालय र अनाथालयका लागि वार्षिक समारोह र प्रगति प्रस्तुति।", "Annual celebration and progress showcase for the Bajura school and orphanage."), place: t("बाजुरा विद्यालय र अनाथालय", "Bajura School & Orphanage") },
]

export const pastEvents: EventItem[] = [
  { type: types.party, date: "Aug 14, 2026", title: t("प्रादेशिक सुशासन सुधार गोलमेच", "Provincial Governance Reform Roundtable"), place: t("धनगढी, सुदूरपश्चिम प्रदेश", "Dhangadhi, Sudurpashchim Province") },
  { type: types.foundation, date: "Jul 2, 2026", title: t("छात्रवृत्ति प्राप्तकर्ता भेटघाट", "Scholarship Recipients Meet & Greet"), place: t("टिकापुर, कैलाली", "Tikapur, Kailali") },
  { type: types.campaign, date: "May 20, 2026", title: t("विश्व वातावरण दिवस रोपाइ", "World Environment Day Tree Plantation"), place: t("कैलाली जिल्ला", "Kailali District") },
]

export const galleryPage = {
  title: t("ग्यालेरी", "Gallery"),
  text: t("कैलाली-२ भरिको निरीक्षण भ्रमणका क्षणहरू।", "Moments from constituency inspection visits across Kailali-2."),
}

export const albums = [
  { title: t("बैतडी अस्पताल तथा एयरपोर्ट बजार निरीक्षण", "Baitadi Hospital & Airport Bazaar Inspection"), photos: [{ src: "/images/gallery-baitadi-airport.jpg", caption: t("बैतडीको केन्द्र गोकुलेश्वरमा अवस्थित अस्पताल र एयरपोर्ट बजारको निरिक्षण।", "Inspection of the hospital at Gokuleshwar, the center of Baitadi, and the airport bazaar area.") }] },
  { title: t("गेटा स्वास्थ्य विज्ञान विश्वविद्यालय निरीक्षण", "Geta University Inspection"), photos: [{ src: "/images/gallery-geta-university.jpg", caption: t("गेटा स्थित शहिद दशरथ चन्द स्वास्थ्य विज्ञान विश्वविद्यालयमा निरिक्षण।", "Inspection at Shahid Dashrath Chand Health Science University, located in Geta.") }] },
]

export const videosPage = {
  title: t("भिडियोहरू", "Videos"),
  text: t("भाषण, अन्तर्वार्ता, क्षेत्र भ्रमण र अभियान फिल्महरू।", "Speeches, interviews, field visits, and campaign films."),
  channel: t("युट्युब च्यानल हेर्नुहोस्", "Visit YouTube Channel"),
}

export const videos = [
  { id: "48Hm22xdUiw", title: t("संसदमा केपी खनालको पहिलो सम्बोधन", "KP Khanal's First Address in Parliament"), text: t("सांसदका रूपमा संसदको सदनमा केपी खनालले दिनुभएको पहिलो सम्बोधन।", "KP Khanal's first address on the floor of Parliament as a Member of Parliament.") },
  { id: "W2KJ023LI3s", title: t("प्रतिपक्षलाई भित्तामा पुर्‍याउने केपी खनालको भाषण", "KP Khanal's Speech That Cornered the Opposition"), text: t("संसदको सदनमा प्रतिपक्षलाई प्रत्युत्तर दिँदै केपी खनालले दिनुभएको भाषण।", "KP Khanal's speech on the floor of Parliament responding to the opposition.") },
  { id: "GdYsnELTI7g", title: t("लम्किचुहाको प्रादेशिक अस्पताल बारे केपी खनाल को सांसदमा दिएको जवाफ", "KP Khanal's Response in Parliament on Lamkichuha Provincial Hospital"), text: t("लम्किचुहाको प्रादेशिक अस्पतालसम्बन्धी प्रश्नमा संसदमा केपी खनालको जवाफ।", "KP Khanal's response in Parliament to a question about the Lamkichuha provincial hospital.") },
  { id: "9MBTCldjSnc", title: t("एलानी जग्गा र सुकुमबासी लाई लालपुर्जा दिने बारे संसद गर्जन", "Parliament Roars Over Land Certificates for Unregistered & Landless Settlers"), text: t("एलानी जग्गा र सुकुम्बासीलाई लालपुर्जा वितरणसम्बन्धी विषयमा संसदमा उठाइएको आवाज।", "A voice raised in Parliament on distributing land-ownership certificates to unregistered and landless settlers.") },
  { id: "-ogYsbEqzhc", title: t("कृषकलाई समयमै मल मिलोस भन्दै केपी खनाल को समितिमा माग", "KP Khanal's Committee Demand: Get Fertilizer to Farmers on Time"), text: t("किसानहरूलाई समयमै मल उपलब्ध गराउनुपर्ने विषयमा समितिमा केपी खनालको माग।", "KP Khanal's demand in committee that farmers receive fertilizer on time.") },
]

export const newsPage = {
  badge: t("मिडिया कभरेज", "In the Press"),
  title: t("समाचार र मिडिया कभरेज", "News & Media Coverage"),
  text: t("केपी खनालको विधायिक काम, अभियान र सामुदायिक पहलहरूको रिपोर्टिङ र कभरेज।", "Reporting and coverage of KP Khanal’s legislative work, campaigns, and community initiatives."),
  subscribeTitle: t("कुनै अपडेट नछुटाउनुहोस्", "Never miss an update"),
  subscribeText: t("समाचार कभरेज र प्रेस विज्ञप्तिहरू तपाईंको इनबक्समा पाउनका लागि सदस्यता लिनुहोस्।", "Subscribe to get news coverage and press releases delivered to your inbox."),
}

export type NewsItem = { category: Text; date: string; title: Text; source: string; url: string; image?: string }

export const news: NewsItem[] = [
  { category: t("कृषि", "Agriculture"), date: "May 19, 2026", title: t("हाम्रो भोक मेटाउने किसानले मल खोज्दै सिंहदरबार आउनुपर्ने बाध्यता हट्नुपर्छ : सांसद खनाल", "Farmers who feed us shouldn't have to come to Singha Durbar looking for fertilizer: MP Khanal"), source: "Online Khabar", url: "https://www.onlinekhabar.com/2026/05/1932394/farmers-who-satisfy-our-hunger-should-be-forced-to-come-to-singha-durbar-in-search-of-fertilizer-mp-khanal", image: "https://onlinekhabar.com/wp-content/uploads/2026/05/kpkhanal.jpg" },
  { category: t("राजनीति", "Politics"), date: "Aug 24, 2026", title: t("कर्णालीका जनता चामल कुरिरहेका छन्, सांसदहरू समीकरण : केपी खनाल", "Karnali's people are still waiting for rice while MPs play politics: KP Khanal"), source: "DC Nepal", url: "https://dcnepal.com/2026/08/786424" },
  { category: t("सामाजिक सञ्जाल", "Social Media"), date: "Jun 10, 2026", title: t("ट्रोल बनाउनेलाई धन्यवाद, भोलि तपाईंका सन्तानले यस्तो भोग्न नपरोस्: सांसद केपी खनाल", "Thanks to the trolls — may your own children never face this tomorrow: MP KP Khanal"), source: "TechPana", url: "https://techpana.com/2026/157606/kp-khanal-responds-to-speaker-employee-troll" },
  { category: t("राजनीति", "Politics"), date: "May 19, 2026", title: t("राजनीति गर्ने एजेन्डा सकिने भएकाले पुराना दल सुकुम्बासी समस्या बल्झाउन चाहन्छन् : केपी खनाल", "Old parties want to reignite the landless-settlers issue because they've run out of political agenda: KP Khanal"), source: "Nepal Khabar", url: "https://www.nepalkhabar.com/politics/275141-2026-5-19-13-11-39" },
  { category: t("सीमा विवाद", "Border Dispute"), date: "Aug 21, 2026", title: t("केपी खनाल भन्छन्- हुम्ला र बाजुराको सीमा विवाद तत्काल समाधान गरौँ", "KP Khanal: Let's resolve the Humla-Bajura border dispute immediately"), source: "Khabarhub", url: "https://www.khabarhub.com/2026/21/972449" },
]

export const socialPage = {
  badge: t("जोडिनुहोस्", "Stay Connected"),
  title: t("सामाजिक सञ्जाल", "Social Media"),
  text: t("फेसबुक, इन्स्टाग्राम, र एक्सबाट प्रत्यक्ष अपडेटहरू — कार्यालयको ताजा जानकारीका लागि फलो गर्नुहोस्।", "Live updates from Facebook, Instagram, and X — follow along for the latest from the office."),
  follow: t("फलो गर्नुहोस्", "Follow on"),
}

export const involvedPage = {
  badge: t("अभियानमा सामेल हुनुहोस्", "Join the Movement"),
  title: t("सहभागी हुनुहोस्", "Get Involved"),
  text: t("स्वयंसेवा, दान, वा जानकारी लिइरहनुहोस् — यो काममा सहयोग गर्ने धेरै तरिकाहरू छन्।", "Volunteer, donate, or stay informed — there are many ways to support this work."),
  waysEyebrow: t("सहभागी हुने तरिकाहरू", "Ways to Get Involved"),
  waysTitle: t("तपाईं कसरी योगदान गर्नुहुन्छ छान्नुहोस्", "Choose how you contribute"),
  ways: [
    { icon: "users", title: t("स्वयंसेवा", "Volunteer"), text: t("अभियान आयोजन, निर्वाचन क्षेत्र सम्पर्क, वा क्लिन कास्थमण्डप सफाइ अभियानमा सामेल हुनुहोस्।", "Join campaign organizing, constituency outreach, or Clean Kasthamandap cleanup drives.") },
    { icon: "heart", title: t("फाउन्डेशनलाई सहयोग गर्नुहोस्", "Support the Foundation"), text: t("बाजुरामा मैना देवी फाउन्डेशनको विद्यालय र अनाथालय कार्यक्रमहरूमा योगदान दिनुहोस्।", "Contribute to the Maina Devi Foundation school and orphanage programs in Bajura.") },
    { icon: "graduation", title: t("छात्रवृत्तिका लागि आवेदन दिनुहोस्", "Apply for a Scholarship"), text: t("कैलाली-२ का विद्यार्थीहरूले सांसद छात्रवृत्ति कार्यक्रमबाट सिधा सहयोगका लागि आवेदन दिन सक्छन्।", "Students in Kailali-2 can apply for direct support through the MP Scholarship Program.") },
    { icon: "megaphone", title: t("सन्देश फैलाउनुहोस्", "Spread the Word"), text: t("हाम्रो पहुँच विस्तार गर्न सामाजिक सञ्जालमा अभियान अपडेटहरू फलो र सेयर गर्नुहोस्।", "Follow and share campaign updates across social media to expand our reach.") },
  ],
  apply: t("सांसद छात्रवृत्तिका लागि आवेदन दिनुहोस्", "Apply for MP Scholarship"),
  ask: t("प्रश्न सोध्नुहोस्", "Ask a Question"),
  formEyebrow: t("स्वयंसेवक साइन-अप", "Volunteer Sign-Up"),
  formTitle: t("अभियानमा सामेल हुनुहोस्", "Join the movement"),
}

export const contactPage = {
  badge: t("सम्पर्क गर्नुहोस्", "Reach Out"),
  title: t("सम्पर्क", "Contact"),
  text: t("निर्वाचन क्षेत्रको समस्या, मिडिया सम्बन्धी जिज्ञासा, वा प्रतिक्रिया छ? कार्यालयमा सन्देश पठाउनुहोस्।", "Have a constituency issue, media inquiry, or feedback? Send a message to the office."),
  direct: t("सिधा सम्पर्क", "Direct Contact"),
  follow: t("सामाजिक सञ्जालमा फलो गर्नुहोस्", "Follow Along"),
}

export const meetingPage = {
  badge: t("समय तय गर्नुहोस्", "Schedule Time"),
  title: t("भेटघाट अनुरोध गर्नुहोस्", "Request a Meeting"),
  text: t("केपी खनाल वा उहाँको निर्वाचन क्षेत्र कार्यालय टोलीसँग व्यक्तिगत वा भर्चुअल भेटघाटको अनुरोध गर्नुहोस्।", "Request an in-person or virtual meeting with KP Khanal or his constituency office team."),
  office: t("निर्वाचन क्षेत्र कार्यालय", "Constituency Office"),
  nextTitle: t("अब के हुन्छ?", "What happens next?"),
  nextText: t("निर्वाचन क्षेत्र कार्यालयले ३-५ कार्य दिनभित्र भेटघाट अनुरोधहरूको समीक्षा गर्छ र मिति, समय, र स्थान पुष्टि गर्न तपाईंलाई सम्पर्क गर्नेछ।", "The constituency office reviews meeting requests within 3-5 business days and will contact you to confirm a date, time, and location."),
}

// Form labels are in English in both languages, as on the original site.
