export function computeAtsScore(skills, jobDescription) {
  const skillsArray = Array.isArray(skills) ? skills : [];
  if (skillsArray.length === 0) return 0;
  
  // Base score based on number of skills
  let baseScore = Math.min(skillsArray.length * 8, 60);
  
  // Bonus for having job description and matching skills
  if (jobDescription && jobDescription.trim()) {
    const jd = jobDescription.toLowerCase();
    let matches = 0;
    for (const skill of skillsArray) {
      const s = String(skill).toLowerCase().trim();
      if (s && jd.includes(s)) {
        matches += 1;
      }
    }
    const matchBonus = Math.round((matches / skillsArray.length) * 40);
    baseScore += matchBonus;
  }
  
  return Math.min(baseScore, 100);
}
