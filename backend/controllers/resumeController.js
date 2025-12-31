import { computeAtsScore } from '../utils/atsChecker.js';
import { resumes } from '../models/Resume.js';

export function createResume(req, res) {
  const body = req.body || {};
  const {
    name = '',
    email = '',
    phone = '',
    education = '',
    skills = [],
    experience = '',
    projects = '',
    jobDescription = '',
    aboutYourself = ''
  } = body;

  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  const normalizedSkills = Array.isArray(skills)
    ? skills
    : String(skills)
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

  const atsScore = computeAtsScore(normalizedSkills, jobDescription || '');

  const resume = {
    id: String(Date.now()),
    name,
    email,
    phone,
    education,
    skills: normalizedSkills,
    experience,
    projects,
    jobDescription,
    aboutYourself,
    atsScore
  };

  resumes.push(resume);
  return res.status(201).json(resume);
}

export function listResumes(req, res) {
  res.json(resumes);
}

export function getResumeById(req, res) {
  const { id } = req.params;
  const resume = resumes.find(r => r.id === id);
  if (!resume) {
    return res.status(404).json({ error: 'Resume not found' });
  }
  return res.json(resume);
}

export function updateResume(req, res) {
  const { id } = req.params;
  const index = resumes.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Resume not found' });
  }
  const current = resumes[index];
  const body = req.body || {};
  const skillsRaw = body.skills !== undefined ? body.skills : current.skills;
  const normalizedSkills = Array.isArray(skillsRaw)
    ? skillsRaw
    : String(skillsRaw)
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
  const jobDescription = body.jobDescription !== undefined ? body.jobDescription : current.jobDescription;
  const updated = {
    ...current,
    ...body,
    skills: normalizedSkills,
  };
  updated.atsScore = computeAtsScore(updated.skills, jobDescription || '');
  resumes[index] = updated;
  return res.json(updated);
}

export function deleteResume(req, res) {
  const { id } = req.params;
  const index = resumes.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Resume not found' });
  }
  const [removed] = resumes.splice(index, 1);
  return res.json({ deleted: true, id: removed.id });
}

export function getCompanySuggestions(req, res) {
  const { id } = req.params;
  const resume = resumes.find(r => r.id === id);
  if (!resume) {
    return res.status(404).json({ error: 'Resume not found' });
  }

  const skills = resume.skills || [];
  const suggestions = [];

  // Tech companies based on skills
  const techCompanies = {
    'javascript': ['Google', 'Facebook', 'Netflix', 'Airbnb', 'Uber'],
    'react': ['Facebook', 'Netflix', 'Airbnb', 'Discord', 'WhatsApp'],
    'python': ['Google', 'Netflix', 'Spotify', 'Instagram', 'Dropbox'],
    'java': ['Amazon', 'LinkedIn', 'Twitter', 'eBay', 'PayPal'],
    'node.js': ['Netflix', 'Uber', 'PayPal', 'LinkedIn', 'Medium'],
    'sql': ['Microsoft', 'Oracle', 'Salesforce', 'Adobe', 'IBM'],
    'aws': ['Amazon', 'Netflix', 'Airbnb', 'Slack', 'Twilio'],
    'docker': ['Google', 'Microsoft', 'IBM', 'Red Hat', 'VMware'],
    'kubernetes': ['Google', 'Microsoft', 'IBM', 'Red Hat', 'VMware'],
    'machine learning': ['Google', 'Facebook', 'Tesla', 'OpenAI', 'NVIDIA'],
    'data science': ['Google', 'Facebook', 'Netflix', 'Spotify', 'Uber']
  };

  skills.forEach(skill => {
    const skillLower = skill.toLowerCase();
    Object.keys(techCompanies).forEach(key => {
      if (skillLower.includes(key) || key.includes(skillLower)) {
        suggestions.push(...techCompanies[key]);
      }
    });
  });

  // Remove duplicates and limit to 10
  const uniqueSuggestions = [...new Set(suggestions)].slice(0, 10);
  
  return res.json({ 
    companies: uniqueSuggestions,
    skills: skills,
    message: uniqueSuggestions.length > 0 
      ? `Based on your skills: ${skills.join(', ')}` 
      : 'Add more technical skills to get company suggestions'
  });
}
