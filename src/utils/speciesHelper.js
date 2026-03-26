import { SPECIES_REGISTRY } from '../config/constants';

export const getSpeciesInfo = (rawName) => {
  const fallback = { 
    common: rawName || "Unknown Species", 
    sci: "Analysis In-Situ", 
    notes: "Detailed phytoremediation strategy generated based on specific metal concentrations detected by the sensor node.", 
    targets: [] 
  };

  if (!rawName || typeof rawName !== 'string') return fallback;
  
  const clean = (s) => s.toLowerCase().replace(/[_-]/g, ' ').replace(/[^a-z0-9 ]/g, '').trim();
  const searchStr = clean(rawName);
  
  const exactMatch = Object.keys(SPECIES_REGISTRY).find(k => 
    clean(k) === searchStr || clean(SPECIES_REGISTRY[k].sci) === searchStr
  );
  if (exactMatch) return { ...SPECIES_REGISTRY[exactMatch], common: exactMatch };

  const inclusionMatch = Object.keys(SPECIES_REGISTRY).find(k => 
    clean(k).includes(searchStr) || clean(SPECIES_REGISTRY[k].sci).includes(searchStr)
  );
  if (inclusionMatch) return { ...SPECIES_REGISTRY[inclusionMatch], common: inclusionMatch };

  const searchWords = searchStr.split(' ').filter(w => w.length > 2);
  if (searchWords.length > 0) {
    const wordMatch = Object.keys(SPECIES_REGISTRY).find(k => {
      const regWords = (clean(k) + ' ' + clean(SPECIES_REGISTRY[k].sci)).split(' ');
      return searchWords.some(sw => regWords.includes(sw));
    });
    if (wordMatch) return { ...SPECIES_REGISTRY[wordMatch], common: wordMatch };
  }

  return fallback;
};