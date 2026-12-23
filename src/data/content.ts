export type Lang = 'en' | 'ta';

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAGBL9syrbnNuU5lCYo_SWaxOjqvdZ7jh8Wv0DML5DexQNDL5tVUGRLWyI31Y7-Lv0D9ahuNYjHSB375YqWuzws8MyJg7e-oUwt-QJ9PA3IvW_Ar_2oSsXI6AeGAo_rTweYWT6B1OWNmiWL913BQW7UgIRK62vpFcNz_2uWwf0r1woNXRV7etmShbMaRakyhthjuP2yem2mRk7dRQW8NV5cU6564QQn_whuu5S_tc2MzSWj90PgRJOGVYP0',
  heroBg: 'https://lh3.googleusercontent.com/aida/ALJJyrCmzTTtlVHItg76CrZGtcmztcKFeIhrb4h4y6BKJNDZgzZn6id_xFdJEetAyGt9WOnx0phJdeKBpLCwa4zTzCzlX2D8ilRSNxTki8v71d6GejU2Y46D5jkBZPr5SwzM4pp7s9fZoKUh0wj6GE2iY-Sj5OnVFfv3wScOLVKKXjlDU0_HzWgbkfN88X8amvBbE50kAFQBYlE4VNhudB4VEMqLFeQx7wQo10se9etfICW4nD8jLPcYJl2KTbnX',
  heroPortrait: 'https://lh3.googleusercontent.com/aida/ALJJyrAJbL96eIhJE5rmOclG3VvGWqACHepwZ0zDcbLdnqpSO8LMFdq5Lojzrid1OfdIYvuioK1N-q-SkotCI6y8Z_wNsbvp8TIe_eobyhsI8N5ng_x4CWXpJQ9LewGT6m6i7n06JcUMhPA12F1A5dYyuzXnLr9zfcLIJA--K_ar5x_GEl-hKwsf_vgH8BlfX-M-ICEI6LWAosLx6Bh2-GpiK-5vk73kQaFADFBoajDR-cUYEOhpOE--VcGTyrmr',
  aboutBg: 'https://lh3.googleusercontent.com/aida/ALJJyrCRvdOEJapHVXzIC9HibRCiMfvb9B_cZAPD7xNJDy9E1wR1NjsMy--SXl69lxpzn_NvzFTai1GXCi1nncMZ5lXf1TdafNJ4t4ayaJXVa2hYGeBNLGxwGPKR_7AL5loww2AW-rS-r0Q9By0ez37uIAA2v9W48Fhw3mR9m5nBa7--Cn7WoCq7Ynp4zysDdOZ_GHiG6YyKeQm7fbmWR96FnDgc8IpeAI3fsAPKcV3P2wb9FsMgT2ivfG0IYQ01',
  aboutPortrait: 'https://lh3.googleusercontent.com/aida/ALJJyrABy7BPk-BYpuRhI0fnIHq29lBqoiPYQyTBHlx6YQjYWpDJU2bPYEBRiE_f5-AjYvZAuHZgmLZ0YrTi0Zts2V6muTGmtcOiof66tK-v6C3z1dPGGtCl2MNnvnWwGhz7kBM3ryLhUVjIaR_AkTc79WOMiF3zACnlIXMkwsUUnHDAXNA7sIdbddgNWVGfswxBX3dkpwboJiF1rg25mIjp33h6DbE8AsSNMOSjCrDM-iegtppqb0LWwk9ifWGI',
  greenSymbolsBg: 'https://lh3.googleusercontent.com/aida/ALJJyrBvbTNu4uVSfWom9B8bO7epPwdMec0YnF8nMvByqjeRes6qjxiyu1Lr1EtUylHRrGZKUwFU5FPMC77DP62ze7Ky6ceMhFX59oKlEPacu2AoaJkXNfxHpQyRCuBLpHyWbIw6wC6pzvyG--JaK56Q37UzOOPuN_MhSzrX94Cp7B2K4G0sq8g3GyA91_O9Nw1JCPGh8VfmE5gKFnYxXpX8tYg9P3ZOBybmTr1go8OTGyTRqZ8a0jdHvoPCtD98',
  programmesBg: 'https://lh3.googleusercontent.com/aida/ALJJyrAZuczJr7cpkQJ9i8j_nZHatm1pkYCTUUPQ-qTGF2z7XVKi1y4DHKFIDrUuubuuWkzD8ChwXG_diGgcLzF2x-QyifR_O1-Xt7C1I89UR0r91EtIkF5pVU_-PeMInK1mOabWOS0hIa8-gPd4P1fYOV1PdcCeIeknnOTj3SEpGbHliT17KU33iAcqzteudTvJhgFgP4MPDX2AZY2GPZm5IUR3Er5zm0P5eAPPB4hPV78QRXlIHdbK0tDOBp0',
  progDailyDiet: 'https://lh3.googleusercontent.com/aida/ALJJyrBKvMliD-ii90uv64Ao7e9G2oVOqOjxHhoDI6pfavSOhrpPpeC6xcfdEzXPYSf6ew99oj2JlNx8x01_W6rGpb6lEKzHN0L5PqSXWKjnNasIJGVCl008m_qPIWM64u0W1-gJZWYdgzIqd_dJcYXYiw0ny_0x1FaWeNIB-V4vnxWjEJ0jkcu7YOKgSqlzCv8tzCDcO20_4IGqjdHrEe5VMKxpV17EdiS364P2DKCFXQlQQN9D00yRUy7GzUk',
  progWeightManagement: 'https://lh3.googleusercontent.com/aida/ALJJyrA9DQY3K635E00Y-MfiqizGBlgfnwHCmqw8r1u5ONJgBBE8Zojpke7WoZ843JYS-AzTxgY0c7XrzcnXJSlU_b2z3jJ6PMW9LY-UWhh_H2G-iuPi-VknQkjdB-m6kzYaPkUs5_SKLrV7LEmPnixpaLCUWsAm005EgQ2RKNiqSbk2KuMjb6VvsDON-iHYkaKW0uWMvgejnUiQTQEjBYS-zalEg6hQspLnB-SEmIakqQfE8tEN5xAuuNnCvB9qWbixvQ_J',
  progInchLoss: 'https://lh3.googleusercontent.com/aida/ALJJyrDzdbUZwAZhw5ElA8zxXNwGgXsvAaHqOwjhlGv7auGNZgAy09GSTuugVLkAW56k8aUnZXyMJJXK5RkXeA97pAzOPASsbDthmhyWun0wJBFGlHWZ5JevNbHq2q1soPLDAhC8SLyTeiHtkvx8c6WBuexpzIhJpaGLqBBhJisSfHyzScjlKU9V0qy4hN8LnT8OkmxHIjgfMBxh0VlknwDdbfTuDCrv5vEjp0kQoT4p3EKobyjl9WA8co9vzw',
  progImmunity: 'https://lh3.googleusercontent.com/aida/ALJJyrAf5EukJiXXwoF94fgj6yg9jQ3VotQUtEQ9eYu4FRGNVk-U76vFF0ClsswWJKR8ed2d375d2HFzO76TdmHQjrEEFiFhAJ2gO_u_kFHqDyzspdWfLIz0TJl8FKUQ0IfcE3HEFzqgI6eEeCAYeJ1fKUjIkTLE1VJCOI23ruLy4j4VcjIDFxEgCfB8kDVLahICdmJihw-QMawjOLIOCHAfDJuuYvKh3ciyWLQC2IeX6WIELzu0DG73WI3S',
  progSportsNutrition: 'https://lh3.googleusercontent.com/aida/ALJJyrA9KpvCNtSIOYussKDlSnjCj683mVdFiQpeCvEaXaP3f01FSZWb5w72rkwtNUDOPZup471u6OKh0IRaUig1pE-N6m3jih0SqlSG3Nj4MwmUL2m16rVAruCc02zjmNvhoesYTxSQWNzf-mQLnF-OOQglyYvXAxG3mFNovXEoZ7zzbspqwj0ATNlshm9C9dINQk3EUhvKxGYKYmgoBFchlD5-joMqcjJoBrI5HMz2l6cHp6CrYw_RtsLIWFEqBq2vUPw',
  progBoneJoint: 'https://lh3.googleusercontent.com/aida/ALJJyrB29BfPJ0NEo3ZcYw3JJQlHoo4ASPMxAZG_2ATMTkq_Kiz09tNV8uxoBUWXzcjwi3MXD-L2EzNehEZOEuUgqBMGCigwkWtgzGwjQwxtn1IRsH0cm8uJQVPUU6X_muTx3h9sbY1R2Dpm-RifxeT5E2TA76PAFNqUpWgfqQ1YYM3PenSeATPnqibTzwXbERL-db7XsIpNn6Dzn2wdfvRNbrHyt8PixoDpZhjehjH1nhkTpCJQYXuy__-DM0g',
  progDigestive: 'https://lh3.googleusercontent.com/aida/ALJJyrA_-JkMW09IsxbXHR4UQzKJDhUbEqF3YL1Bb3dsdiKxIT3UQKezrWYWAxEn9mpnOH2bPzuGepB1xb7a_jximoGw-O39KHb423IApfzFyTJkhJ2fKWWVUC0AO3t8LddXzDATxi0G45-A6FDD89V5zgENy19jY7v4woyO_c94liYh96EEkqk5CKQmyz2a4Z6ZRZhPX9oJ9kZIQl6KSSIBktvJq17vf_B482etTThtQjnJ0bbrF8zSgD18',
  progHeartHealth: 'https://lh3.googleusercontent.com/aida/ALJJyrAz_FbzBqYzMtMcKCugPeVRctF0bOPapSWqbdmRY3vYnBg1heXUQbYc4n-28cqIgVqfeXxC8N8oPrP1fwZ4f5dxjLI7oB7E-f2On-mGY3XMDYNcG-TV1c2437E-ppglzR8Z005zjFjGw5sE4OudwQvb4gZAO4hoehmby7JmKy9OIst5rYqSPCuo2iFk7khrQ8iML1z6pbWpsaAAn9UkyQbh7jSxqoGCE50HnuzaYvDmdjbdJ1OqUgkcxDuIMA',
  progBrainHealth: 'https://lh3.googleusercontent.com/aida/ALJJyrDY07HGAwc-C1BoQRke5C16aDNxX0LcnrYYfN9j7VV5S6eYzUjG5dZzzbcI8bEdzB2RPeVd9xjxWGzobJ0t9B3m8YgxJE0Dxu2kJXylFlxlZgAw6sNXMme2WVvLTEvEU9VZmpI4houZjmnbRWVVYRMgmSYP8usOBuY8cg0o0vSenwpxEF0_fIl54k3zNWcopm1vEqiDlwimvBgEej-5BsBYWrlX6lNUsF5t993egNBujBgiOTSeKbFeeDdI',
  progKidsNutrition: 'https://lh3.googleusercontent.com/aida/ALJJyrBp54MBK37Qjlj-RuNva6WAeyKRr3FSnpv0gv68x0hESrQdp4_NMxnlmJzlBJg2BbB_Qgp1YM_0BIIgIejduAQLP9M1cCg6TB7eE6e2K-VNA2aOTA8kRJXdCFANg6SeWrIZPS55LiEH3y1CF-Br2P3LRGGgwfKNG5Zh6WdjXDqXnl2v6uBlXMVeio1oGzCI-nJj6FqsKlAwkNLeVBHAHoRXBmcgejA7fTlol98G_WFpUpcuJeqJeJZ0da49WQrk',
  progEyeHealth: 'https://lh3.googleusercontent.com/aida/ALJJyrBDPoZ93xivtXSbJg9rmvuPdBVOX6UQffsnqfCFpDf9Vi6ZXElvCLVBUV_1X8DE9GrFH_pnBtvao7X8ydno0pUj1ERhKaJ0kXz0Pi4FpC8dt3OyLszcihKvZ7GiHKxl8oXy5JZRne3YMhA0V82Hom54dX32kX5G_GVABDEy04dESDCNhuOaBzMSsGzgxMDle_XbrSGAeyFz5MYxrXFFUppSmsdqLM367uHLMrlnU8a2qm9Lp_OSJ4bVsac',
  progOuterNutrition: 'https://lh3.googleusercontent.com/aida/ALJJyrDr2WXunh-628kt4jXDoFFqTnA8IIo4uCU8QlZMzSuXFkzSfNeRENJRiPwxjHy5BSzcP_tkey_BlR1CliabpczEV2-c7eqq09J_PZGOT5-j7eIRVVVVa3ovq5KrDqLsn75tiUp3cCMOIoE5s7RuWggxNy3JjejJCgW_nb8g7PV3pVOEzGjUZa0c55kb3wdGBrLOGYsuEHYEV9rND7ITxEBbSasFojg8E6BOsVapvKZMypn4g4Rf6zQaET8P_OSW',
  coachingBg: 'https://lh3.googleusercontent.com/aida/ALJJyrDbOHGxr_0hv84DRtClDO3bOSmgttZ07IJrvdzqezQA8JjJ6261Wo51U0W3OMrpXnGc3yQsBT6wG3DLBloYbEWUGpVJSDWoRBnUp4TbiLlRZ5Yv8guulOr53muskp6k3_IklbRgaU5W7nIa6JJ5sv0627TqS9UFsTuNsXZAVUMPbCALQuYRu6BHvJLXvOe9Yyd54SwIPdVxg_Sq2VVc6HMZwizWreg0FYPwT-wOekik-DgcBnba_z4as1IL',
  coachingCounselling: 'https://lh3.googleusercontent.com/aida/ALJJyrCC1ZSUcPfdpy54xZUFxH0tGrbQaqCVGKrkRxfCsqfA-d4tAkcRlwnRl7kTzObVLdzzHyqNx8aFL-1-gpLu9Id_7vFXmMB_Rj8J8op_1CTThAJ_fQn1rOs9owsVoHzLKgVZOpI0k6jWFvfUIydcR6Aa-auetaOxCsV3ey3v3bMYwYnTZaghqfMDKjpNARpevexdn3IOdWkdpxPSQ2mDfcjg50A8AwgB_7JEPVG7_ZPphAtX6ereQUMYEnhysw',
  coachingLifestyle: 'https://lh3.googleusercontent.com/aida/ALJJyrD--ah3gbDoQ891Elbm5uQU-kIXa1fJh8oWGl8e3_rqGtR5oS5i5XEXfWHUZckHryA_HZmPLqNyN1ZqUT3DDYM_8WW0lZEx-QJu8F2kQ1u8nBLkzjgDrKB0aEj7yi39hSNbW9sdzb0UlO1kTkYxzbgpPTI8DBW8jHOTkLCxMvM4HHWf7glF2WdWEQeF35VS6O_GsTbFYIkKlu6uPtBjO7esyV9Az1BjglWZ9zK7mnSDqEyMG5zb-9BHlpl8',
  lifestyleEmotional: 'https://lh3.googleusercontent.com/aida/ALJJyrBVbZFY7oTHFTaNEzSksEDHJbx-ou84jOq4bAZ45kPgYIP0bPs5QJvUfIN93K600xJ3DQ4zGw6cf1Su5MOCypmU9MUsipDnb2s7aJt1peLQzHzq96ApwxgdGL0-OppBNQkjRibn_f_GP3RDvCP9Sb8FR0nZAks-oDpeGpjSWSUAqZ2MGs49ixSyKdMLGdZ1OEKVQjskdmqjjI_c5QctrQUzi28vuhW9EQkL2p6Fy135GuwnQSk8DEkA_5WDyhw',
} as const;

export const PAGE_TITLES: Record<Lang, string> = {
  en: 'SV FITCOUPLE MDU | Personal Wellness, Nutrition & Fitness Coaching',
  ta: 'SV FITCOUPLE MDU | தனிநபர் ஆரோக்கியம், ஊட்டச்சத்து & உடற்பயிற்சி',
};

export interface NavItem {
  id: string;
  label: Record<Lang, string>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: { en: 'Home', ta: 'முகப்பு' } },
  { id: 'about', label: { en: 'About Us', ta: 'எங்களைப் பற்றி' } },
  { id: 'evaluation', label: { en: 'Wellness Evaluation', ta: 'உடல்நல மதிப்பீடு' } },
  { id: 'programmes', label: { en: 'Programmes', ta: 'திட்டங்கள்' } },
  { id: 'coaching', label: { en: 'Personal Coaching', ta: 'தனிநபர் பயிற்சி' } },
  { id: 'contact', label: { en: 'Contact', ta: 'தொடர்பு' } },
];

export const HEADER_COPY = {
  subtitle: {
    fitness: { en: 'Fitness', ta: 'உடற்பயிற்சி' },
    nutrition: { en: 'Nutrition', ta: 'ஊட்டச்சத்து' },
    transformation: { en: 'Transformation', ta: 'மாற்றம்' },
  },
  cta: { en: 'BOOK FREE EVALUATION', ta: 'இலவச மதிப்பீடு பதிவு' },
};

export const HERO_COPY = {
  kicker: {
    en: 'YOUR JOURNEY TO BETTER LIVING BEGINS HERE',
    ta: 'சிறந்த வாழ்க்கைக்கான உங்கள் பயணம் இங்கே தொடங்குகிறது',
  },
  headlineStart: { en: 'FEEL BETTER.', ta: 'சிறப்பாக உணருங்கள்.' },
  headlineAccent: { en: 'LIVE HEALTHIER.', ta: 'ஆரோக்கியமாக வாழுங்கள்.' },
  headlineEnd: { en: 'BE HAPPIER.', ta: 'மகிழ்ச்சியாக இருங்கள்.' },
  description: {
    en: "A healthier life doesn't happen overnight. It begins with small choices, better habits and the right guidance.",
    ta: 'ஆரோக்கியமான வாழ்க்கை ஒரே இரவில் உருவாகாது. அது சிறிய தேர்வுகள், நல்ல பழக்கங்கள் மற்றும் சரியான வழிகாட்டுதலுடன் தொடங்குகிறது.',
  },
  primaryCta: {
    en: 'Book Your Free Wellness Evaluation',
    ta: 'உங்கள் இலவச உடல்நல மதிப்பீட்டைப் பதிவு செய்யுங்கள்',
  },
  secondaryCta: {
    en: 'Explore Our Programmes',
    ta: 'எங்கள் திட்டங்களைப் பாருங்கள்',
  },
  motto: {
    en: 'A Better You Begins With One Small Step.',
    ta: 'சிறந்த நீங்களாக மாறுவது ஒரு சிறிய அடியிலிருந்து தொடங்குகிறது.',
  },
  badgeLabel: {
    en: 'PERSONAL WELLNESS COACHING',
    ta: 'தனிநபர் ஆரோக்கியப் பயிற்சி',
  },
  badgeNames: {
    en: 'Seetha & Vinoth',
    ta: 'சீதா & வினோத்',
  },
  badgeTagline: {
    en: 'Healthy Living Starts Here.',
    ta: 'ஆரோக்கியமான வாழ்க்கை இங்கே தொடங்குகிறது.',
  },
};

export const PILLARS = [
  {
    icon: 'fitness_center',
    title: { en: 'FITNESS', ta: 'உடற்பயிற்சி' },
    desc: {
      en: 'Practical movement routines tailored to your lifestyle.',
      ta: 'உங்கள் வாழ்க்கை முறைக்கு ஏற்ப எளிய உடற்பயிற்சி முறைகள்.',
    },
  },
  {
    icon: 'nutrition',
    title: { en: 'NUTRITION', ta: 'ஊட்டச்சத்து' },
    desc: {
      en: 'Balanced daily eating awareness for lasting energy.',
      ta: 'நீடித்த ஆற்றலுக்கான சமச்சீர் தினசரி உணவு விழிப்புணர்வு.',
    },
  },
  {
    icon: 'auto_awesome',
    title: { en: 'TRANSFORMATION', ta: 'வாழ்க்கை மாற்றம்' },
    desc: {
      en: 'Change Your Mindset. Change Your Lifestyle.',
      ta: 'உங்கள் எண்ணத்தை மாற்றுங்கள். உங்கள் வாழ்க்கை முறையை மாற்றுங்கள்.',
    },
  },
];

export const ABOUT_COPY = {
  kicker: { en: 'GET TO KNOW US', ta: 'எங்களைப் பற்றி அறிந்து கொள்ளுங்கள்' },
  headline: {
    en: 'YOUR WELLNESS MATTERS. YOUR JOURNEY INSPIRES US.',
    ta: 'உங்கள் ஆரோக்கியம் முக்கியம். உங்கள் பயணம் எங்களுக்கு உத்வேகம் அளிக்கிறது.',
  },
  quote: {
    en: '"We don\'t believe in one lifestyle for everyone. We believe in finding a healthier approach that works for you."',
    ta: '"அனைவருக்கும் ஒரே வாழ்க்கை முறை பொருந்தும் என்று நாங்கள் நம்பவில்லை. உங்களுக்குப் பொருத்தமான ஆரோக்கிய வழியைக் கண்டறிவதே எங்கள் நம்பிக்கை."',
  },
  cta: { en: 'GET TO KNOW YOUR COACHES', ta: 'உங்கள் பயிற்சியாளர்களைப் பற்றி அறியுங்கள்' },
  coaches: [
    {
      name: { en: 'Seetha', ta: 'சீதா' },
      role: { en: 'Personal Wellness Coach', ta: 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்' },
    },
    {
      name: { en: 'Vinoth', ta: 'வினோத்' },
      role: { en: 'Personal Wellness Coach', ta: 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்' },
    },
  ],
};

export const EVALUATION_COPY = {
  kicker: { en: 'KNOW YOUR BODY BETTER', ta: 'உங்கள் உடலை நன்கு அறிந்து கொள்ளுங்கள்' },
  headline: {
    en: 'UNDERSTANDING YOUR BODY IS THE FIRST STEP TOWARDS BETTER WELLNESS.',
    ta: 'உங்கள் உடலைப் புரிந்துகொள்வது சிறந்த ஆரோக்கியத்திற்கான முதல் படியாகும்.',
  },
  description: {
    en: "Every individual is different. Understanding your body's composition can help you become more aware of your wellness and lifestyle goals. Our wellness evaluation introduces you to important body composition measurements and helps you understand where to begin.",
    ta: 'ஒவ்வொரு மனிதரும் வேறுபட்டவர்கள். உங்கள் உடலின் அமைப்பைப் புரிந்துகொள்வது உங்கள் ஆரோக்கியம் மற்றும் வாழ்க்கை முறை இலக்குகளை அறிய உதவும். எங்கள் மதிப்பீடு முக்கிய உடல் அளவீடுகளை அறிமுகப்படுத்தி, எங்கிருந்து தொடங்க வேண்டும் என்பதைக் காட்டுகிறது.',
  },
  cta: {
    en: 'BOOK YOUR FREE WELLNESS EVALUATION',
    ta: 'உங்கள் இலவச உடல்நல மதிப்பீட்டைப் பதிவு செய்யுங்கள்',
  },
  disclaimer: {
    en: 'Body composition measurements are for general wellness awareness and are not a medical diagnosis.',
    ta: 'உடல் அமைப்பு அளவீடுகள் பொது ஆரோக்கிய விழிப்புணர்வுக்காக மட்டுமே; இவை மருத்துவப் பரிசோதனை அல்ல.',
  },
  items: [
    {
      number: '01',
      icon: 'water_drop',
      title: { en: 'Body Water', ta: 'உடல் நீர்ச்சத்து' },
      desc: {
        en: "Understand your body's water composition.",
        ta: 'உங்கள் உடலின் நீர்ச்சத்து அளவைப் புரிந்து கொள்ளுங்கள்.',
      },
    },
    {
      number: '02',
      icon: 'accessibility_new',
      title: { en: 'Physique Rating', ta: 'உடல் அமைப்பு மதிப்பீடு' },
      desc: {
        en: 'Explore your overall body composition profile.',
        ta: 'உங்கள் ஒட்டுமொத்த உடல் அமைப்பு நிலையை அறிந்து கொள்ளுங்கள்.',
      },
    },
    {
      number: '03',
      icon: 'pie_chart',
      title: { en: 'Body Fat', ta: 'உடல் கொழுப்பு' },
      desc: {
        en: 'Understand your body fat measurement.',
        ta: 'உங்கள் உடல் கொழுப்பு அளவீட்டைப் புரிந்து கொள்ளுங்கள்.',
      },
    },
    {
      number: '04',
      icon: 'skeleton',
      title: { en: 'Bone Mass', ta: 'எலும்பு நிறை' },
      desc: {
        en: 'Explore your bone mass measurement.',
        ta: 'உங்கள் எலும்பு நிறை அளவீட்டை அறிந்து கொள்ளுங்கள்.',
      },
    },
    {
      number: '05',
      icon: 'fitness_center',
      title: { en: 'Muscle Mass', ta: 'தசை நிறை' },
      desc: {
        en: 'Understand your muscle composition.',
        ta: 'உங்கள் தசை அமைப்பைப் புரிந்து கொள்ளுங்கள்.',
      },
    },
    {
      number: '06',
      icon: 'monitor_heart',
      title: { en: 'Visceral Fat', ta: 'உள்ளுறுப்பு கொழுப்பு' },
      desc: {
        en: 'Learn about fat stored around internal organs.',
        ta: 'உள் உறுப்புகளைச் சுற்றி சேரும் கொழுப்பைப் பற்றி அறியுங்கள்.',
      },
    },
    {
      number: '07',
      icon: 'hourglass_top',
      title: { en: 'Metabolic Age', ta: 'வளர்சிதை மாற்ற வயது' },
      desc: {
        en: 'Explore your estimated metabolic age.',
        ta: 'உங்கள் மதிப்பிடப்பட்ட வளர்சிதை மாற்ற வயதை அறியுங்கள்.',
      },
    },
    {
      number: '08',
      icon: 'bolt',
      title: { en: 'Metabolic Rate', ta: 'வளர்சிதை மாற்ற விகிதம்' },
      desc: {
        en: 'Understand your estimated energy expenditure.',
        ta: 'உங்கள் மதிப்பிடப்பட்ட ஆற்றல் செலவைப் புரிந்து கொள்ளுங்கள்.',
      },
    },
    {
      number: '09',
      icon: 'straighten',
      title: { en: 'Height & Weight', ta: 'உயரம் & எடை' },
      desc: {
        en: 'Review your basic body measurements.',
        ta: 'உங்கள் அடிப்படை உடல் அளவீடுகளைப் பாருங்கள்.',
      },
    },
  ],
};

export interface ProgrammeItem {
  id: string;
  image: string;
  alt: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  topicValue: string;
}

export const PROGRAMMES_COPY = {
  kicker: { en: 'WELLNESS FOR EVERYDAY LIFE', ta: 'தினசரி வாழ்க்கைக்கான ஆரோக்கியம்' },
  headline: {
    en: 'A HEALTHIER LIFESTYLE HAS MANY DIMENSIONS.',
    ta: 'ஆரோக்கியமான வாழ்க்கை முறைக்கு பல பரிமாணங்கள் உள்ளன.',
  },
  description: {
    en: 'Wellness is more than a number on a weighing scale. It is about how you eat, move, feel and care for yourself. Explore our wellness-focused programmes designed around different lifestyle and nutrition needs.',
    ta: 'ஆரோக்கியம் என்பது எடை இயந்திரத்தின் எண் மட்டுமல்ல. அது நீங்கள் உண்ணும் விதம், இயங்கும் விதம், உணரும் விதம் மற்றும் உங்களைப் பராமரிக்கும் விதம் பற்றியது. பல்வேறு வாழ்க்கை முறை மற்றும் ஊட்டச்சத்து தேவைகளுக்காக வடிவமைக்கப்பட்ட எங்கள் திட்டங்களைப் பாருங்கள்.',
  },
  items: [
    {
      id: 'daily-diet',
      image: IMAGES.progDailyDiet,
      alt: 'Balanced daily Indian wellness meal bowl',
      title: { en: 'Daily Balanced Diet', ta: 'தினசரி சமச்சீர் உணவு' },
      desc: {
        en: 'Build better eating habits with balanced nutrition awareness.',
        ta: 'சமச்சீர் ஊட்டச்சத்து விழிப்புணர்வுடன் சிறந்த உணவுப் பழக்கங்களை உருவாக்குங்கள்.',
      },
      topicValue: 'Daily Balanced Diet & Weight Management',
    },
    {
      id: 'weight-management',
      image: IMAGES.progWeightManagement,
      alt: 'Mindful nutrition and herbal tea for sustainable weight management',
      title: { en: 'Weight Management', ta: 'எடை மேலாண்மை' },
      desc: {
        en: 'Work towards sustainable weight-related lifestyle goals.',
        ta: 'நிலையான எடை மேலாண்மை வாழ்க்கை முறை இலக்குகளை நோக்கிச் செயல்படுங்கள்.',
      },
      topicValue: 'Daily Balanced Diet & Weight Management',
    },
    {
      id: 'inch-loss',
      image: IMAGES.progInchLoss,
      alt: 'Morning stretching and healthy body composition habits',
      title: { en: 'Inch / Fat Loss', ta: 'அங்குலம் / கொழுப்பு குறைப்பு' },
      desc: {
        en: 'Understand body composition and healthy lifestyle habits.',
        ta: 'உடல் அமைப்பு மற்றும் ஆரோக்கிய வாழ்க்கை பழக்கங்களைப் புரிந்து கொள்ளுங்கள்.',
      },
      topicValue: 'Daily Balanced Diet & Weight Management',
    },
    {
      id: 'immunity',
      image: IMAGES.progImmunity,
      alt: 'Fresh botanicals, turmeric, ginger, and herbal infusion for immunity',
      title: { en: 'Strong Immunity', ta: 'வலுவான நோய் எதிர்ப்பு சக்தி' },
      desc: {
        en: 'Learn everyday habits that support general wellbeing.',
        ta: 'பொது நலனை ஆதரிக்கும் தினசரி பழக்கங்களைக் கற்றுக்கொள்ளுங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'sports-nutrition',
      image: IMAGES.progSportsNutrition,
      alt: 'Active lifestyle nutrition and post-run hydration',
      title: { en: 'Sports Nutrition', ta: 'விளையாட்டு ஊட்டச்சத்து' },
      desc: {
        en: 'Explore nutrition awareness for active lifestyles.',
        ta: 'சுறுசுறுப்பான வாழ்க்கை முறைக்கான ஊட்டச்சத்து விழிப்புணர்வை அறியுங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'bone-joint',
      image: IMAGES.progBoneJoint,
      alt: 'Outdoor mobility and gentle yoga for bone and joint health',
      title: { en: 'Bone & Joint Health', ta: 'எலும்பு & மூட்டு ஆரோக்கியம்' },
      desc: {
        en: 'Discover nutrition and movement habits for everyday mobility.',
        ta: 'தினசரி இயக்கத்திற்கான ஊட்டச்சத்து மற்றும் உடற்பயிற்சி பழக்கங்களை அறியுங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'digestive',
      image: IMAGES.progDigestive,
      alt: 'Fresh probiotic foods, mint, and fiber-rich greens for digestive wellness',
      title: { en: 'Digestive Health', ta: 'செரிமான ஆரோக்கியம்' },
      desc: {
        en: 'Build awareness around balanced eating and digestive wellness.',
        ta: 'சமச்சீர் உணவு மற்றும் செரிமான ஆரோக்கியம் குறித்த விழிப்புணர்வை உருவாக்குங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'heart-health',
      image: IMAGES.progHeartHealth,
      alt: 'Heart-conscious whole foods including walnuts, berries, and leafy greens',
      title: { en: 'Heart Health', ta: 'இதய ஆரோக்கியம்' },
      desc: {
        en: 'Explore heart-conscious lifestyle and nutrition habits.',
        ta: 'இதயத்திற்கு உகந்த வாழ்க்கை முறை மற்றும் ஊட்டச்சத்து பழக்கங்களை அறியுங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'brain-health',
      image: IMAGES.progBrainHealth,
      alt: 'Calm morning ritual with green tea and almonds for brain health',
      title: { en: 'Brain Health', ta: 'மூளை ஆரோக்கியம்' },
      desc: {
        en: 'Support everyday wellbeing through healthy lifestyle practices.',
        ta: 'ஆரோக்கியமான வாழ்க்கை முறை பழக்கங்கள் மூலம் தினசரி நலனை ஆதரியுங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'kids-nutrition',
      image: IMAGES.progKidsNutrition,
      alt: 'Indian mother and child preparing colorful fresh fruits',
      title: { en: 'Kids Nutrition', ta: 'குழந்தைகள் ஊட்டச்சத்து' },
      desc: {
        en: 'Encourage healthy food habits during childhood.',
        ta: 'குழந்தைப் பருவத்தில் ஆரோக்கியமான உணவுப் பழக்கங்களை ஊக்குவிக்குங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'eye-health',
      image: IMAGES.progEyeHealth,
      alt: 'Fresh carrots, blueberries, and spinach for everyday eye care',
      title: { en: 'Eye Health', ta: 'கண் ஆரோக்கியம்' },
      desc: {
        en: 'Learn about nutrition and everyday eye-care habits.',
        ta: 'ஊட்டச்சத்து மற்றும் தினசரி கண் பராமரிப்பு பழக்கங்களைப் பற்றி அறியுங்கள்.',
      },
      topicValue: 'Wellness Living Programme',
    },
    {
      id: 'outer-nutrition',
      image: IMAGES.progOuterNutrition,
      alt: 'Minimalist botanical skincare routine essentials',
      title: { en: 'Outer Nutrition', ta: 'வெளிப்புற ஊட்டச்சத்து (சரும பராமரிப்பு)' },
      desc: {
        en: 'Discover simple skincare and personal care routines.',
        ta: 'எளிய சருமம் மற்றும் தனிநபர் பராமரிப்பு முறைகளைக் கண்டறியுங்கள்.',
      },
      topicValue: 'Outer Nutrition & Skincare',
    },
  ] as ProgrammeItem[],
};

export const WELLNESS_LIVING_COPY = {
  kicker: { en: 'LIVE WELL. EVERY DAY.', ta: 'தினமும் நலமுடன் வாழுங்கள்.' },
  headline: {
    en: 'SMALL HEALTHY HABITS. A LIFETIME OF BETTER LIVING.',
    ta: 'சிறிய ஆரோக்கியப் பழக்கங்கள். வாழ்நாள் முழுவதும் சிறந்த வாழ்க்கை.',
  },
  description: {
    en: 'True wellness is not about following a temporary routine. It is about building habits that stay with you. Our Wellness Living Programme brings together different aspects of everyday health, nutrition and lifestyle awareness.',
    ta: 'உண்மையான ஆரோக்கியம் என்பது தற்காலிகமான ஒன்றல்ல. அது உங்களுடன் நிலைத்திருக்கும் பழக்கங்களை உருவாக்குவதாகும். எங்கள் ஆரோக்கிய வாழ்க்கைத் திட்டம் தினசரி உடல்நலம், ஊட்டச்சத்து மற்றும் வாழ்க்கை முறை விழிப்புணர்வை ஒருங்கிணைக்கிறது.',
  },
  quote: {
    en: 'Because living well should never be a short-term goal. It should become your way of life.',
    ta: 'நலமுடன் வாழ்வது ஒரு குறுகிய கால இலக்காக இருக்கக்கூடாது; அது உங்கள் வாழ்க்கை முறையாக மாற வேண்டும்.',
  },
  items: [
    { icon: 'shield_with_heart', accent: 'deep', label: { en: 'Strong Immunity', ta: 'வலுவான நோய் எதிர்ப்பு சக்தி' } },
    { icon: 'nutrition', accent: 'leaf', label: { en: 'Daily Balanced Diet', ta: 'தினசரி சமச்சீர் உணவு' } },
    { icon: 'child_care', accent: 'deep', label: { en: 'Kids Nutrition', ta: 'குழந்தைகள் ஊட்டச்சத்து' } },
    { icon: 'directions_run', accent: 'leaf', label: { en: 'Energy & Fitness', ta: 'ஆற்றல் & உடற்பயிற்சி' } },
    { icon: 'eco', accent: 'deep', label: { en: 'Digestive Health', ta: 'செரிமான ஆரோக்கியம்' } },
    { icon: 'favorite', accent: 'leaf', label: { en: 'Heart Health', ta: 'இதய ஆரோக்கியம்' } },
    { icon: 'visibility', accent: 'deep', label: { en: 'Eye Health', ta: 'கண் ஆரோக்கியம்' } },
    { icon: 'psychology', accent: 'leaf', label: { en: 'Brain Health', ta: 'மூளை ஆரோக்கியம்' } },
    { icon: 'face_retouching_natural', accent: 'deep', label: { en: 'Skin Health', ta: 'சரும ஆரோக்கியம்' } },
    { icon: 'self_improvement', accent: 'leaf', label: { en: 'Bone & Joint Health', ta: 'எலும்பு & மூட்டு ஆரோக்கியம்' } },
    { icon: 'balance', accent: 'deep', label: { en: 'Weight Loss & Gain', ta: 'எடை குறைப்பு & அதிகரிப்பு' } },
    { icon: 'sports_handball', accent: 'leaf', label: { en: 'Sports Nutrition', ta: 'விளையாட்டு ஊட்டச்சத்து' } },
    { icon: 'wb_sunny', accent: 'deep', label: { en: 'Healthy Aging', ta: 'ஆரோக்கியமான முதுமை' } },
  ],
};

export const COACHING_COPY = {
  kicker: { en: 'GUIDANCE THAT UNDERSTANDS YOU', ta: 'உங்களைப் புரிந்துகொள்ளும் வழிகாட்டுதல்' },
  headline: {
    en: 'PERSONAL GUIDANCE. A MORE CONFIDENT YOU.',
    ta: 'தனிப்பட்ட வழிகாட்டுதல். தன்னம்பிக்கையான நீங்கள்.',
  },
  description: {
    en: "Every person has a different starting point, different challenges and different wellness goals. That's why personal guidance matters. Seetha and Vinoth focus on understanding individual needs, sharing practical lifestyle guidance and helping people develop healthier everyday routines.",
    ta: 'ஒவ்வொருவருக்கும் வெவ்வேறு தொடக்கப் புள்ளி, சவால்கள் மற்றும் ஆரோக்கிய இலக்குகள் உள்ளன. அதனால்தான் தனிப்பட்ட வழிகாட்டுதல் முக்கியமானது. சீதா மற்றும் வினோத் தனிப்பட்ட தேவைகளைப் புரிந்துகொண்டு ஆரோக்கியமான தினசரி பழக்கங்களை வளர்க்க உதவுகிறார்கள்.',
  },
  row1: [
    {
      kicker: { en: '01 — PERSONAL WELLNESS COUNSELLING', ta: '01 — தனிநபர் ஆரோக்கிய ஆலோசனை' },
      colorClass: 'text-champagne-dark',
      title: { en: 'Friendly Conversations & Clarity', ta: 'நட்பான உரையாடல் & தெளிவு' },
      desc: {
        en: 'Understand your wellness goals through friendly conversations and individual guidance.',
        ta: 'நட்பான உரையாடல்கள் மற்றும் தனிப்பட்ட வழிகாட்டுதல் மூலம் உங்கள் ஆரோக்கிய இலக்குகளைப் புரிந்து கொள்ளுங்கள்.',
      },
    },
    {
      kicker: { en: '02 — FOOD & LIFESTYLE GUIDANCE', ta: '02 — உணவு & வாழ்க்கை முறை வழிகாட்டுதல்' },
      colorClass: 'text-emerald-deep',
      title: { en: 'Thoughtful Everyday Habits', ta: 'சிந்தனைமிக்க தினசரி பழக்கங்கள்' },
      desc: {
        en: 'Make everyday food choices and lifestyle habits more thoughtful and balanced.',
        ta: 'தினசரி உணவுத் தேர்வுகள் மற்றும் வாழ்க்கை முறை பழக்கங்களைச் சமச்சீராக மாற்றுங்கள்.',
      },
    },
  ],
  row2: [
    {
      kicker: { en: '03 — PERSONAL FITNESS TRAINING', ta: '03 — தனிநபர் உடற்பயிற்சிப் பயிற்சி' },
      colorClass: 'text-emerald-deep',
      title: { en: 'Practical Movement Routines', ta: 'நடைமுறை உடற்பயிற்சி முறைகள்' },
      desc: {
        en: 'Explore practical movement and fitness routines suited to your activity level.',
        ta: 'உங்கள் செயல்பாட்டு நிலைக்கு ஏற்ற நடைமுறை உடற்பயிற்சிகளை ஆராயுங்கள்.',
      },
    },
    {
      kicker: { en: '04 — HEALTH AWARENESS PROGRAMMES', ta: '04 — ஆரோக்கிய விழிப்புணர்வுத் திட்டங்கள்' },
      colorClass: 'text-champagne-dark',
      title: { en: 'Everyday Wellness Education', ta: 'தினசரி ஆரோக்கியக் கல்வி' },
      desc: {
        en: 'Learn more about everyday wellness, nutrition and healthy lifestyle practices.',
        ta: 'தினசரி ஆரோக்கியம், ஊட்டச்சத்து மற்றும் ஆரோக்கியமான வாழ்க்கை முறைகளைப் பற்றி மேலும் அறியுங்கள்.',
      },
    },
  ],
  quote: {
    en: '"Your goals are personal. Your guidance should be personal too."',
    ta: '"உங்கள் இலக்குகள் தனிப்பட்டவை. உங்கள் வழிகாட்டுதலும் தனிப்பட்டதாகவே இருக்க வேண்டும்."',
  },
  cta: { en: 'CONNECT WITH OUR COACHES', ta: 'எங்கள் பயிற்சியாளர்களுடன் இணையுங்கள்' },
};

export const WHY_CHOOSE_COPY = {
  headline: {
    en: 'BECAUSE YOUR WELLNESS DESERVES PERSONAL ATTENTION.',
    ta: 'உங்கள் ஆரோக்கியம் தனிப்பட்ட கவனத்திற்கு தகுதியானது.',
  },
  description: {
    en: 'A healthier lifestyle begins with the right understanding and continues with the right support. At SV FITCOUPLE MDU, we focus on four important parts of your wellness journey.',
    ta: 'ஆரோக்கியமான வாழ்க்கை முறை சரியான புரிதலுடன் தொடங்கி சரியான ஆதரவுடன் தொடர்கிறது. SV FITCOUPLE MDU-வில், உங்கள் பயணத்தின் நான்கு முக்கிய அம்சங்களில் கவனம் செலுத்துகிறோம்.',
  },
  items: [
    {
      icon: 'diversity_1',
      bgClass: 'bg-emerald-deep',
      title: { en: 'PERSONALIZED WELLNESS GUIDANCE', ta: 'தனிப்பயனாக்கப்பட்ட ஆரோக்கிய வழிகாட்டுதல்' },
      desc: {
        en: 'Guidance that starts by understanding your individual needs.',
        ta: 'உங்கள் தனிப்பட்ட தேவைகளைப் புரிந்துகொண்டு தொடங்கும் வழிகாட்டுதல்.',
      },
    },
    {
      icon: 'analytics',
      bgClass: 'bg-obsidian',
      title: { en: 'BODY WELLNESS EVALUATION', ta: 'உடல் ஆரோக்கிய மதிப்பீடு' },
      desc: {
        en: 'Become more aware of your body composition and measurements.',
        ta: 'உங்கள் உடல் அமைப்பு மற்றும் அளவீடுகள் குறித்து அதிக விழிப்புணர்வு பெறுங்கள்.',
      },
    },
    {
      icon: 'restaurant',
      bgClass: 'bg-emerald-deep',
      title: { en: 'NUTRITION & LIFESTYLE AWARENESS', ta: 'ஊட்டச்சத்து & வாழ்க்கை முறை விழிப்புணர்வு' },
      desc: {
        en: 'Discover practical ways to make healthier everyday choices.',
        ta: 'தினமும் ஆரோக்கியமான தேர்வுகளைச் செய்வதற்கான நடைமுறை வழிகளைக் கண்டறியுங்கள்.',
      },
    },
    {
      icon: 'directions_walk',
      bgClass: 'bg-obsidian',
      title: { en: 'FITNESS & HEALTHY LIVING SUPPORT', ta: 'உடற்பயிற்சி & ஆரோக்கிய வாழ்க்கை ஆதரவு' },
      desc: {
        en: 'Build positive habits through movement, fitness awareness and guidance.',
        ta: 'இயக்கம், உடற்பயிற்சி விழிப்புணர்வு மற்றும் வழிகாட்டுதல் மூலம் நல்ல பழக்கங்களை உருவாக்குங்கள்.',
      },
    },
  ],
};

export const EMOTIONAL_COPY = {
  headline: {
    en: "DON'T WAIT FOR TOMORROW TO FEEL BETTER.",
    ta: 'நன்றாக உணர நாளை வரை காத்திருக்காதீர்கள்.',
  },
  subheadline: { en: 'START WITH TODAY.', ta: 'இன்றே தொடங்குங்கள்.' },
  body: {
    en: 'Your health is part of every dream, every relationship and every beautiful moment in life. Make time for yourself. Choose better habits. Give your wellness the attention it deserves.',
    ta: 'உங்கள் ஆரோக்கியம் வாழ்க்கையின் ஒவ்வொரு கனவிலும், உறவிலும், அழகான தருணத்திலும் உள்ளது. உங்களுக்காக நேரம் ஒதுக்குங்கள். சிறந்த பழக்கங்களைத் தேர்ந்தெடுங்கள்.',
  },
  tagline: {
    en: 'Healthy Life... Happy Life...',
    ta: 'ஆரோக்கியமான வாழ்க்கை... மகிழ்ச்சியான வாழ்க்கை...',
  },
};

export const TOPIC_OPTIONS = [
  {
    value: 'Free Wellness Evaluation',
    label: { en: 'Free Wellness Evaluation', ta: 'இலவச உடல்நல மதிப்பீடு' },
  },
  {
    value: 'Daily Balanced Diet & Weight Management',
    label: {
      en: 'Daily Balanced Diet & Weight Management',
      ta: 'தினசரி சமச்சீர் உணவு & எடை மேலாண்மை',
    },
  },
  {
    value: 'Personal Wellness Coaching',
    label: { en: 'Personal Wellness Coaching', ta: 'தனிநபர் ஆரோக்கியப் பயிற்சி' },
  },
  {
    value: 'Wellness Living Programme',
    label: { en: 'Wellness Living Programme', ta: 'ஆரோக்கிய வாழ்க்கைத் திட்டம்' },
  },
  {
    value: 'Outer Nutrition & Skincare',
    label: {
      en: 'Outer Nutrition & Skincare',
      ta: 'வெளிப்புற ஊட்டச்சத்து & சரும பராமரிப்பு',
    },
  },
];

export const CONTACT_COPY = {
  kicker: { en: 'YOUR NEXT CHAPTER STARTS HERE', ta: 'உங்கள் அடுத்த அத்தியாயம் இங்கே தொடங்குகிறது' },
  headline: {
    en: "LET'S TAKE THE FIRST STEP TOGETHER.",
    ta: 'முதல் அடியை ஒன்றாக எடுத்து வைப்போம்.',
  },
  description: {
    en: 'Thinking about improving your lifestyle? Want to understand your body better? Or simply looking for guidance to build healthier everyday habits? We would love to hear from you.',
    ta: 'உங்கள் வாழ்க்கை முறையை மேம்படுத்த விரும்புகிறீர்களா? உங்கள் உடலை நன்கு புரிந்துகொள்ள விரும்புகிறீர்களா? உங்களிடமிருந்து கேட்க நாங்கள் ஆவலாக உள்ளோம்.',
  },
  cards: {
    call: {
      title: { en: 'CALL US', ta: 'அழையுங்கள்' },
      desc: { en: 'Connect with our wellness team.', ta: 'எங்கள் ஆரோக்கியக் குழுவுடன் இணையுங்கள்.' },
    },
    whatsapp: {
      title: { en: 'WHATSAPP US', ta: 'வாட்ஸ்அப் செய்யுங்கள்' },
      desc: { en: 'Start a direct conversation.', ta: 'நேரடி உரையாடலைத் தொடங்குங்கள்.' },
      action: { en: 'Chat on WhatsApp', ta: 'வாட்ஸ்அப்பில் உரையாடுங்கள்' },
    },
    follow: {
      title: { en: 'FOLLOW US', ta: 'பின்தொடருங்கள்' },
      desc: {
        en: 'Explore our wellness updates on Instagram.',
        ta: 'இன்ஸ்டாகிராமில் எங்கள் ஆரோக்கியப் பதிவுகளைப் பாருங்கள்.',
      },
    },
  },
  form: {
    fullName: { en: 'Full Name', ta: 'முழுப் பெயர்' },
    fullNamePlaceholder: { en: 'Enter your full name', ta: 'உங்கள் முழுப் பெயரை உள்ளிடவும்' },
    phone: { en: 'Phone Number', ta: 'தொலைபேசி எண்' },
    phonePlaceholder: { en: 'e.g. 9876543210', ta: 'எ.கா. 9876543210' },
    email: { en: 'Email Address (optional)', ta: 'மின்னஞ்சல் முகவரி (விருப்பம்)' },
    emailPlaceholder: { en: 'you@example.com', ta: 'you@example.com' },
    preferredDate: { en: 'Preferred Consultation Date', ta: 'விரும்பும் ஆலோசனைத் தேதி' },
    topic: { en: 'What would you like to know about?', ta: 'எதைப் பற்றி அறிய விரும்புகிறீர்கள்?' },
    message: { en: 'Message', ta: 'செய்தி' },
    messagePlaceholder: {
      en: 'Share your wellness goals or any questions you have...',
      ta: 'உங்கள் ஆரோக்கிய இலக்குகள் அல்லது கேள்விகளைப் பகிரவும்...',
    },
    submit: { en: 'BEGIN MY WELLNESS JOURNEY', ta: 'என் ஆரோக்கியப் பயணத்தைத் தொடங்குங்கள்' },
    success: {
      en: 'Thank you for reaching out! Our wellness team will connect with you soon.',
      ta: 'தொடர்பு கொண்டமைக்கு நன்றி! எங்கள் ஆரோக்கியக் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.',
    },
    whatsappFollowup: {
      en: 'Send enquiry on WhatsApp',
      ta: 'வாட்ஸ்அப்பில் விசாரணையை அனுப்பவும்',
    },
    errors: {
      nameRequired: { en: 'Please enter your full name.', ta: 'உங்கள் முழுப் பெயரை உள்ளிடவும்.' },
      phoneInvalid: {
        en: 'Please enter a valid 10-digit phone number.',
        ta: 'சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.',
      },
      emailInvalid: {
        en: 'Please enter a valid email address.',
        ta: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      },
    },
  },
};

export const FOOTER_COPY = {
  quickLinks: { en: 'QUICK LINKS', ta: 'விரைவு இணைப்புகள்' },
  followUs: { en: 'FOLLOW US', ta: 'பின்தொடருங்கள்' },
  instagram: { en: 'Instagram: @vk07wellnesscoach', ta: 'இன்ஸ்டாகிராம்: @vk07wellnesscoach' },
  contact: { en: 'CONTACT', ta: 'தொடர்புக்கு' },
  copyright: {
    en: '© 2026 SV FITCOUPLE MDU. All Rights Reserved.',
    ta: '© 2026 SV FITCOUPLE MDU. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },
  disclaimer: {
    en: 'Wellness education and lifestyle guidance. Not a substitute for professional medical advice.',
    ta: 'ஆரோக்கியக் கல்வி மற்றும் வாழ்க்கை முறை வழிகாட்டுதல் மட்டுமே. இது மருத்துவ ஆலோசனைக்கு மாற்றல்ல.',
  },
};

export const CONTACT_INFO = {
  phone1: '8148282822',
  phone2: '9952203441',
  whatsappUrl: 'https://wa.me/918148282822',
  instagramUrl: 'https://www.instagram.com/vk07wellnesscoach/',
  instagramHandle: '@vk07wellnesscoach',
};
