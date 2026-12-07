import { LIFE_PATHS, SERVICES } from '../data/catalog.js';

const PYTHAGOREAN_MAP = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const CHALDEAN_MAP = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export const PLANETARY_PROFILES = {
  1: {
    planet: 'Sun (Surya)',
    luckyColors: 'Gold, Saffron, Warm Yellow',
    luckyDays: 'Sunday, Monday',
    gemstone: 'Ruby (Manik)',
    rudraksha: '1 Mukhi / 12 Mukhi',
    yantra: 'Surya Yantra',
    friendly: [1, 2, 3, 5, 9],
    avoid: [8],
    vibration: 'Authority, leadership, pioneering initiatives, and executive visibility.',
  },
  2: {
    planet: 'Moon (Chandra)',
    luckyColors: 'Pearl White, Cream, Silver',
    luckyDays: 'Monday, Friday',
    gemstone: 'Natural Pearl (Moti)',
    rudraksha: '2 Mukhi',
    yantra: 'Chandra Yantra',
    friendly: [1, 2, 3, 5],
    avoid: [4, 8, 9],
    vibration: 'Intuition, diplomacy, emotional intelligence, and harmonious partnerships.',
  },
  3: {
    planet: 'Jupiter (Guru)',
    luckyColors: 'Turmeric Yellow, Amber, Cream',
    luckyDays: 'Thursday, Tuesday',
    gemstone: 'Yellow Sapphire (Pukhraj)',
    rudraksha: '5 Mukhi',
    yantra: 'Guru Yantra',
    friendly: [1, 2, 3, 5, 9],
    avoid: [6],
    vibration: 'Wisdom, education, advisory authority, financial growth, and teaching.',
  },
  4: {
    planet: 'Rahu (Uranus)',
    luckyColors: 'Electric Blue, Slate, Light Grey',
    luckyDays: 'Saturday, Sunday',
    gemstone: 'Hessonite (Gomed)',
    rudraksha: '8 Mukhi',
    yantra: 'Rahu Yantra',
    friendly: [1, 5, 6, 7],
    avoid: [2, 4, 8, 9],
    vibration: 'Systems building, unconventional innovation, research, and disciplined execution.',
  },
  5: {
    planet: 'Mercury (Budh)',
    luckyColors: 'Emerald Green, Mint, White',
    luckyDays: 'Wednesday, Friday',
    gemstone: 'Emerald (Panna)',
    rudraksha: '4 Mukhi',
    yantra: 'Budh Yantra',
    friendly: [1, 2, 3, 5, 6],
    avoid: [],
    vibration: 'Commerce, communication, adaptability, networking, and rapid business momentum.',
  },
  6: {
    planet: 'Venus (Shukra)',
    luckyColors: 'Ivory, Pastel Pink, Sky Blue',
    luckyDays: 'Friday, Wednesday',
    gemstone: 'Diamond / White Opal',
    rudraksha: '6 Mukhi',
    yantra: 'Shukra / Shree Yantra',
    friendly: [4, 5, 6, 7, 8],
    avoid: [3],
    vibration: 'Prosperity, domestic harmony, aesthetics, luxury, and client goodwill.',
  },
  7: {
    planet: 'Ketu (Neptune)',
    luckyColors: 'Soft Lavender, Sea Green, Off-White',
    luckyDays: 'Monday, Thursday',
    gemstone: "Cat's Eye (Lehsunia)",
    rudraksha: '9 Mukhi',
    yantra: 'Ketu Yantra',
    friendly: [1, 3, 4, 5, 6],
    avoid: [2],
    vibration: 'Deep analysis, spiritual insight, research mastery, and strategic clarity.',
  },
  8: {
    planet: 'Saturn (Shani)',
    luckyColors: 'Midnight Blue, Charcoal, Deep Violet',
    luckyDays: 'Saturday, Friday',
    gemstone: 'Blue Sapphire (Neelam)',
    rudraksha: '7 Mukhi',
    yantra: 'Shani Yantra',
    friendly: [3, 5, 6],
    avoid: [1, 2, 4, 8, 9],
    vibration: 'Institutional wealth, patience, legal/real-estate authority, and karmic rewards.',
  },
  9: {
    planet: 'Mars (Mangal)',
    luckyColors: 'Coral Red, Terracotta, Rose',
    luckyDays: 'Tuesday, Thursday',
    gemstone: 'Red Coral (Moonga)',
    rudraksha: '3 Mukhi',
    yantra: 'Mangal Yantra',
    friendly: [1, 3, 5, 6, 9],
    avoid: [2, 4, 8],
    vibration: 'Courage, decisive action, humanitarian leadership, and completion of goals.',
  },
};

const RASHI_SYLLABLE_TABLE = [
  {
    rashi: 'Mesha (Aries)',
    lord: 'Mars (Mangal)',
    nakshatra: 'Ashwini / Bharani / Krittika',
    gemstone: 'Red Coral (Moonga)',
    rudraksha: '3 Mukhi',
    yantra: 'Mangal Yantra',
    luckyDay: 'Tuesday',
    prefixes: ['CHU', 'CHE', 'CHO', 'LA', 'LI', 'LU', 'LE', 'LO', 'AA', 'A'],
  },
  {
    rashi: 'Vrishabha (Taurus)',
    lord: 'Venus (Shukra)',
    nakshatra: 'Krittika / Rohini / Mrigashira',
    gemstone: 'Diamond / White Sapphire',
    rudraksha: '6 Mukhi',
    yantra: 'Shukra Yantra',
    luckyDay: 'Friday',
    prefixes: ['EE', 'OO', 'VA', 'VI', 'VU', 'VE', 'VO', 'WA', 'WI', 'I', 'U', 'E', 'O'],
  },
  {
    rashi: 'Mithuna (Gemini)',
    lord: 'Mercury (Budh)',
    nakshatra: 'Mrigashira / Ardra / Punarvasu',
    gemstone: 'Emerald (Panna)',
    rudraksha: '4 Mukhi',
    yantra: 'Budh Yantra',
    luckyDay: 'Wednesday',
    prefixes: ['KAA', 'KEE', 'KOO', 'GHA', 'CHA', 'KA', 'KI', 'KU', 'KE', 'KO', 'HA'],
  },
  {
    rashi: 'Karka (Cancer)',
    lord: 'Moon (Chandra)',
    nakshatra: 'Punarvasu / Pushya / Ashlesha',
    gemstone: 'Natural Pearl (Moti)',
    rudraksha: '2 Mukhi',
    yantra: 'Chandra Yantra',
    luckyDay: 'Monday',
    prefixes: ['HI', 'HU', 'HE', 'HO', 'DA', 'DI', 'DU', 'DE', 'DO'],
  },
  {
    rashi: 'Simha (Leo)',
    lord: 'Sun (Surya)',
    nakshatra: 'Magha / Purva Phalguni / Uttara Phalguni',
    gemstone: 'Ruby (Manik)',
    rudraksha: '1 Mukhi / 12 Mukhi',
    yantra: 'Surya Yantra',
    luckyDay: 'Sunday',
    prefixes: ['MA', 'MI', 'MU', 'ME', 'MO', 'TA', 'TI', 'TU', 'TE'],
  },
  {
    rashi: 'Kanya (Virgo)',
    lord: 'Mercury (Budh)',
    nakshatra: 'Uttara Phalguni / Hasta / Chitra',
    gemstone: 'Emerald (Panna)',
    rudraksha: '4 Mukhi',
    yantra: 'Budh Yantra',
    luckyDay: 'Wednesday',
    prefixes: ['TO', 'PA', 'PI', 'PU', 'SHA', 'NA', 'THA', 'PE', 'PO'],
  },
  {
    rashi: 'Tula (Libra)',
    lord: 'Venus (Shukra)',
    nakshatra: 'Chitra / Swati / Vishakha',
    gemstone: 'Opal / Diamond',
    rudraksha: '6 Mukhi',
    yantra: 'Shukra Yantra',
    luckyDay: 'Friday',
    prefixes: ['RA', 'RI', 'RU', 'RE', 'RO', 'TA', 'TI', 'TU', 'TE'],
  },
  {
    rashi: 'Vrishchika (Scorpio)',
    lord: 'Mars (Mangal)',
    nakshatra: 'Vishakha / Anuradha / Jyeshtha',
    gemstone: 'Red Coral (Moonga)',
    rudraksha: '3 Mukhi',
    yantra: 'Mangal Yantra',
    luckyDay: 'Tuesday',
    prefixes: ['TO', 'NA', 'NI', 'NU', 'NE', 'NO', 'YA', 'YI', 'YU'],
  },
  {
    rashi: 'Dhanu (Sagittarius)',
    lord: 'Jupiter (Guru)',
    nakshatra: 'Mula / Purva Ashadha / Uttara Ashadha',
    gemstone: 'Yellow Sapphire (Pukhraj)',
    rudraksha: '5 Mukhi',
    yantra: 'Guru Yantra',
    luckyDay: 'Thursday',
    prefixes: ['YE', 'YO', 'BHA', 'BHI', 'BHU', 'DHA', 'PHA', 'BHE'],
  },
  {
    rashi: 'Makara (Capricorn)',
    lord: 'Saturn (Shani)',
    nakshatra: 'Uttara Ashadha / Shravana / Dhanishta',
    gemstone: 'Blue Sapphire (Neelam)',
    rudraksha: '7 Mukhi',
    yantra: 'Shani Yantra',
    luckyDay: 'Saturday',
    prefixes: ['BHO', 'JA', 'JI', 'KHI', 'KHU', 'KHE', 'KHO', 'GA', 'GI'],
  },
  {
    rashi: 'Kumbha (Aquarius)',
    lord: 'Saturn (Shani)',
    nakshatra: 'Dhanishta / Shatabhisha / Purva Bhadrapada',
    gemstone: 'Blue Sapphire / Amethyst',
    rudraksha: '7 Mukhi',
    yantra: 'Shani Yantra',
    luckyDay: 'Saturday',
    prefixes: ['GU', 'GE', 'GO', 'SA', 'SI', 'SU', 'SE', 'SO', 'DA'],
  },
  {
    rashi: 'Meena (Pisces)',
    lord: 'Jupiter (Guru)',
    nakshatra: 'Purva Bhadrapada / Uttara Bhadrapada / Revati',
    gemstone: 'Yellow Sapphire (Pukhraj)',
    rudraksha: '5 Mukhi',
    yantra: 'Guru Yantra',
    luckyDay: 'Thursday',
    prefixes: ['DI', 'DU', 'THA', 'JHA', 'DE', 'DO', 'CHA', 'CHI'],
  },
];

export function reduceToSingleDigit(num, preserveMaster = false) {
  let n = Math.abs(Number(num)) || 0;
  while (n > 9) {
    if (preserveMaster && (n === 11 || n === 22 || n === 33)) {
      return n;
    }
    n = String(n)
      .split('')
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return n;
}

export function calculateDateNumbers(dob) {
  if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
    throw new Error('Date of birth must be in YYYY-MM-DD format.');
  }
  const [yearStr, monthStr, dayStr] = dob.split('-');
  const day = Number(dayStr);
  const month = Number(monthStr);
  const year = Number(yearStr);

  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2100) {
    throw new Error('Please enter a valid date of birth.');
  }

  const mulank = reduceToSingleDigit(day, false);
  const allDigits = dob.replaceAll('-', '').split('').map(Number);
  const allDigitsSum = allDigits.reduce((acc, ch) => acc + ch, 0);
  const masterOrRoot = reduceToSingleDigit(allDigitsSum, true);
  const lifePath = reduceToSingleDigit(allDigitsSum, false);

  const dayDigits = String(day).split('').join(' + ');
  const mulankFormula =
    day > 9 ? `Day ${day} -> ${dayDigits} = ${mulank}` : `Day ${day} = ${mulank}`;
  const bhagyankFormula = `${allDigits.join(' + ')} = ${allDigitsSum} -> ${lifePath}`;

  return {
    mulank,
    bhagyank: lifePath,
    lifePath,
    masterNumber: masterOrRoot > 9 ? masterOrRoot : null,
    mulankFormula,
    bhagyankFormula,
  };
}

export function calculateNameNumbers(fullName) {
  const cleaned = String(fullName || '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');

  if (!cleaned) {
    return {
      pythagoreanTotal: 0,
      expressionNumber: null,
      chaldeanTotal: 0,
      chaldeanRoot: null,
      soulUrge: null,
      personalityNumber: null,
    };
  }

  let pyth = 0;
  let chald = 0;
  let vowelSum = 0;
  let consonantSum = 0;

  for (const ch of cleaned) {
    const pVal = PYTHAGOREAN_MAP[ch] || 0;
    pyth += pVal;
    chald += CHALDEAN_MAP[ch] || 0;
    if (VOWELS.has(ch)) {
      vowelSum += pVal;
    } else {
      consonantSum += pVal;
    }
  }

  return {
    pythagoreanTotal: pyth,
    expressionNumber: reduceToSingleDigit(pyth, false),
    chaldeanTotal: chald,
    chaldeanRoot: reduceToSingleDigit(chald, false),
    soulUrge: vowelSum > 0 ? reduceToSingleDigit(vowelSum, false) : null,
    personalityNumber: consonantSum > 0 ? reduceToSingleDigit(consonantSum, false) : null,
  };
}

export function calculateLoShuGrid(dob) {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  for (const ch of String(dob || '').replace(/[^1-9]/g, '')) {
    const digit = Number(ch);
    if (counts[digit] !== undefined) {
      counts[digit] += 1;
    }
  }

  const { mulank, bhagyank } = calculateDateNumbers(dob);
  const grid = [
    [4, 9, 2],
    [3, 5, 7],
    [8, 1, 6],
  ].map((row) =>
    row.map((num) => ({
      number: num,
      count: counts[num],
      present: counts[num] > 0,
    }))
  );

  const hasAll = (nums) => nums.every((n) => counts[n] > 0);
  const activePlanes = [];
  if (hasAll([4, 9, 2])) activePlanes.push('Mental / Thought Plane (4-9-2)');
  if (hasAll([3, 5, 7])) activePlanes.push('Emotional / Will Plane (3-5-7)');
  if (hasAll([8, 1, 6])) activePlanes.push('Practical / Action Plane (8-1-6)');
  if (hasAll([4, 5, 6])) activePlanes.push('Golden Raj Yoga Plane (4-5-6)');
  if (hasAll([2, 5, 8])) activePlanes.push('Silver Raj Yoga Plane (2-5-8)');
  if (hasAll([4, 3, 8])) activePlanes.push('Vision & Planning Line (4-3-8)');
  if (hasAll([9, 5, 1])) activePlanes.push('Willpower & Fame Line (9-5-1)');
  if (hasAll([2, 7, 6])) activePlanes.push('Action & Prosperity Line (2-7-6)');

  const missingNumbers = Object.entries(counts)
    .filter(([, cnt]) => cnt === 0)
    .map(([num]) => Number(num));

  return {
    counts,
    grid,
    mulank,
    bhagyank,
    activePlanes,
    missingNumbers,
  };
}

export function calculateKuaNumber(dob, gender = 'female') {
  const year = Number(String(dob || '').split('-')[0]);
  if (!year) return null;
  const yearSum = reduceToSingleDigit(
    String(year)
      .split('')
      .reduce((a, b) => a + Number(b), 0),
    false
  );
  let kua = gender === 'male' ? 11 - yearSum : yearSum + 4;
  kua = reduceToSingleDigit(kua, false);
  if (kua === 5) kua = gender === 'male' ? 2 : 8;
  return kua;
}

export function analyzeNumerologyProfile({ fullName, dob, focusArea, gender = 'female' }) {
  const dateNumbers = calculateDateNumbers(dob);
  const nameNumbers = calculateNameNumbers(fullName);
  const loShu = calculateLoShuGrid(dob);
  const kuaNumber = calculateKuaNumber(dob, gender);
  const lifePathInfo = LIFE_PATHS.find((item) => item.number === dateNumbers.lifePath) || LIFE_PATHS[0];
  const planetaryProfile = PLANETARY_PROFILES[dateNumbers.mulank] || PLANETARY_PROFILES[1];

  const focusServiceMap = {
    career: 'career-guidance',
    job: 'job-guidance',
    corporate: 'corporate-consultation',
    marriage: 'marriage-horoscope-compatibility',
    naming: 'naming-consultation',
    finance: 'corporate-consultation',
    property: 'housewarming-griha-pravesh',
  };

  const targetServiceId = focusServiceMap[focusArea] || lifePathInfo.recommendedServiceId;
  const recommendedService =
    SERVICES.find((s) => s.id === targetServiceId) || SERVICES[0];

  const now = new Date();
  const currentYearDigits = String(now.getFullYear())
    .split('')
    .reduce((a, b) => a + Number(b), 0);
  const [, monthStr, dayStr] = dob.split('-');
  const personalYear = reduceToSingleDigit(
    Number(dayStr) + Number(monthStr) + currentYearDigits,
    false
  );
  const personalMonth = reduceToSingleDigit(personalYear + (now.getMonth() + 1), false);
  const personalDay = reduceToSingleDigit(personalMonth + now.getDate(), false);

  return {
    fullName: fullName?.trim() || 'Guest Seeker',
    dob,
    ...dateNumbers,
    ...nameNumbers,
    kuaNumber,
    personalYear,
    personalMonth,
    personalDay,
    loShu,
    planetaryProfile,
    lifePathProfile: lifePathInfo,
    recommendedService: {
      id: recommendedService.id,
      title: recommendedService.title,
      priceInr: recommendedService.priceInr,
      priceUsd: recommendedService.priceUsd,
    },
  };
}

export function analyzeMobileNumber({ mobileNumber, dob }) {
  const digits = String(mobileNumber || '').replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    throw new Error('Please enter a valid 10-digit mobile number.');
  }
  const compoundTotal = digits.split('').reduce((acc, d) => acc + Number(d), 0);
  const rootNumber = reduceToSingleDigit(compoundTotal, false);
  const planetInfo = PLANETARY_PROFILES[rootNumber] || PLANETARY_PROFILES[1];

  let compatibilityStatus = 'Neutral / Balanced';
  let compatibilityScore = 76;
  let mulank = null;
  let bhagyank = null;

  if (dob && /^\d{4}-\d{2}-\d{2}$/.test(dob)) {
    const dateNums = calculateDateNumbers(dob);
    mulank = dateNums.mulank;
    bhagyank = dateNums.bhagyank;
    const mulankPlanet = PLANETARY_PROFILES[mulank];
    if (mulankPlanet?.friendly.includes(rootNumber)) {
      compatibilityStatus = 'Highly Auspicious & Supportive';
      compatibilityScore = 92;
    } else if (mulankPlanet?.avoid.includes(rootNumber)) {
      compatibilityStatus = 'Needs Number Calibration';
      compatibilityScore = 54;
    } else {
      compatibilityStatus = 'Moderately Harmonious';
      compatibilityScore = 78;
    }
  }

  return {
    mobileNumber: digits,
    compoundTotal,
    rootNumber,
    planet: planetInfo.planet,
    vibration: planetInfo.vibration,
    luckyColors: planetInfo.luckyColors,
    mulank,
    bhagyank,
    compatibilityStatus,
    compatibilityScore,
  };
}

export function analyzeVehicleNumber({ vehicleNumber, dob }) {
  const cleaned = String(vehicleNumber || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (cleaned.length < 4) {
    throw new Error('Please enter a valid vehicle registration number (e.g. KA01AB1234).');
  }

  let total = 0;
  for (const ch of cleaned) {
    if (/\d/.test(ch)) {
      total += Number(ch);
    } else {
      total += CHALDEAN_MAP[ch] || 0;
    }
  }
  const rootNumber = reduceToSingleDigit(total, false);
  const planetInfo = PLANETARY_PROFILES[rootNumber] || PLANETARY_PROFILES[1];

  let compatibilityStatus = 'Balanced Road Vibration';
  let compatibilityScore = 78;
  let mulank = null;

  if (dob && /^\d{4}-\d{2}-\d{2}$/.test(dob)) {
    const dateNums = calculateDateNumbers(dob);
    mulank = dateNums.mulank;
    const mulankPlanet = PLANETARY_PROFILES[mulank];
    if (mulankPlanet?.friendly.includes(rootNumber)) {
      compatibilityStatus = 'Auspicious & Protective Alignment';
      compatibilityScore = 94;
    } else if (mulankPlanet?.avoid.includes(rootNumber)) {
      compatibilityStatus = 'Friction Alert — Remedy Recommended';
      compatibilityScore = 52;
    }
  }

  return {
    vehicleNumber: cleaned,
    compoundTotal: total,
    rootNumber,
    planet: planetInfo.planet,
    vibration: planetInfo.vibration,
    luckyColors: planetInfo.luckyColors,
    mulank,
    compatibilityStatus,
    compatibilityScore,
  };
}

export function calculateRashiFromName(name) {
  const cleaned = String(name || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
  if (!cleaned) {
    throw new Error('Please enter a name to find Rashi & Nakshatra.');
  }

  let matched = null;
  let bestLen = 0;
  for (const entry of RASHI_SYLLABLE_TABLE) {
    for (const prefix of entry.prefixes) {
      if (cleaned.startsWith(prefix) && prefix.length > bestLen) {
        bestLen = prefix.length;
        matched = entry;
      }
    }
  }

  if (!matched) {
    const nameNums = calculateNameNumbers(cleaned);
    const idx = ((nameNums.chaldeanRoot || 1) - 1) % RASHI_SYLLABLE_TABLE.length;
    matched = RASHI_SYLLABLE_TABLE[idx];
  }

  const nameNumbers = calculateNameNumbers(cleaned);
  return {
    name: name.trim(),
    ...matched,
    chaldeanTotal: nameNumbers.chaldeanTotal,
    chaldeanRoot: nameNumbers.chaldeanRoot,
    expressionNumber: nameNumbers.expressionNumber,
  };
}

export function calculateCompatibility({ person1Name, person1Dob, person2Name, person2Dob }) {
  const p1Dates = calculateDateNumbers(person1Dob);
  const p2Dates = calculateDateNumbers(person2Dob);
  const p1Names = calculateNameNumbers(person1Name);
  const p2Names = calculateNameNumbers(person2Name);

  const p1Planet = PLANETARY_PROFILES[p1Dates.mulank] || PLANETARY_PROFILES[1];
  const p2Planet = PLANETARY_PROFILES[p2Dates.mulank] || PLANETARY_PROFILES[1];

  let score = 68;
  if (p1Planet.friendly.includes(p2Dates.mulank)) score += 14;
  else if (p1Planet.avoid.includes(p2Dates.mulank)) score -= 14;

  const p1BhagPlanet = PLANETARY_PROFILES[p1Dates.bhagyank];
  if (p1BhagPlanet?.friendly.includes(p2Dates.bhagyank)) score += 12;
  else if (p1BhagPlanet?.avoid.includes(p2Dates.bhagyank)) score -= 10;

  if (p1Dates.mulank === p2Dates.mulank || p1Dates.bhagyank === p2Dates.bhagyank) {
    score += 4;
  }

  score = Math.max(40, Math.min(98, score));
  const verdict =
    score >= 82
      ? 'Strong Harmonious Alignment'
      : score >= 65
        ? 'Balanced & Workable Match'
        : 'Requires Kundli & Communication Guidance';

  const p1LoShu = calculateLoShuGrid(person1Dob);
  const p2LoShu = calculateLoShuGrid(person2Dob);
  const p1FilledByP2 = p1LoShu.missingNumbers.filter((n) => p2LoShu.counts[n] > 0);
  const p2FilledByP1 = p2LoShu.missingNumbers.filter((n) => p1LoShu.counts[n] > 0);

  return {
    score,
    verdict,
    p1LoShu,
    p2LoShu,
    p1FilledByP2,
    p2FilledByP1,
    person1: {
      name: person1Name?.trim() || 'Partner 1',
      dob: person1Dob,
      mulank: p1Dates.mulank,
      bhagyank: p1Dates.bhagyank,
      planet: p1Planet.planet,
      chaldeanRoot: p1Names.chaldeanRoot,
    },
    person2: {
      name: person2Name?.trim() || 'Partner 2',
      dob: person2Dob,
      mulank: p2Dates.mulank,
      bhagyank: p2Dates.bhagyank,
      planet: p2Planet.planet,
      chaldeanRoot: p2Names.chaldeanRoot,
    },
    guidance:
      score >= 82
        ? 'Your Driver (Mulank) and Destiny (Bhagyank) rulers support mutual growth, shared values, and financial stability.'
        : 'A full Birth Chart & Kundli Matching consultation is recommended to harmonize differing planetary rhythms.',
  };
}

export function analyzeBusinessOrHouse({ input, category = 'business', dob }) {
  const cleaned = String(input || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (!cleaned) {
    throw new Error('Please enter a Business Name, Brand Name, House Number, or Signature.');
  }

  let chaldeanTotal = 0;
  let pythagoreanTotal = 0;
  for (const ch of cleaned) {
    if (/\d/.test(ch)) {
      chaldeanTotal += Number(ch);
      pythagoreanTotal += Number(ch);
    } else {
      chaldeanTotal += CHALDEAN_MAP[ch] || 0;
      pythagoreanTotal += PYTHAGOREAN_MAP[ch] || 0;
    }
  }

  const rootNumber = reduceToSingleDigit(chaldeanTotal, false);
  const pythagoreanRoot = reduceToSingleDigit(pythagoreanTotal, false);
  const planetInfo = PLANETARY_PROFILES[rootNumber] || PLANETARY_PROFILES[1];

  let compatibilityStatus = 'Balanced Resonance';
  let compatibilityScore = 80;
  if (dob && /^\d{4}-\d{2}-\d{2}$/.test(dob)) {
    const { mulank } = calculateDateNumbers(dob);
    const ownerPlanet = PLANETARY_PROFILES[mulank];
    if (ownerPlanet?.friendly.includes(rootNumber)) {
      compatibilityStatus = 'Highly Prosperous & Aligned';
      compatibilityScore = 95;
    } else if (ownerPlanet?.avoid.includes(rootNumber)) {
      compatibilityStatus = 'Spelling / Digit Calibration Suggested';
      compatibilityScore = 58;
    }
  }

  return {
    input: String(input).trim(),
    category,
    chaldeanTotal,
    rootNumber,
    pythagoreanTotal,
    pythagoreanRoot,
    planet: planetInfo.planet,
    vibration: planetInfo.vibration,
    luckyColors: planetInfo.luckyColors,
    compatibilityStatus,
    compatibilityScore,
  };
}
