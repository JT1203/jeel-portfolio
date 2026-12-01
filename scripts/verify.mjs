import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROFILE } from '../src/data/profile.js';
import { PROJECTS } from '../src/data/projects.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

const errors = [];

// 1. Verify resume asset exists
const resumeFile = path.join(publicDir, PROFILE.resume.url.replace(/^\//, ''));
if (!fs.existsSync(resumeFile)) {
  errors.push(`Missing resume asset: ${resumeFile}`);
}

// 2. Verify all project metadata, case study fields, and local image files
const slugs = new Set();
for (const project of PROJECTS) {
  if (!project.slug || !project.name || !project.status || !project.caseStudy) {
    errors.push(`Project ${project.id || 'unknown'} is missing required fields.`);
    continue;
  }
  if (slugs.has(project.slug)) {
    errors.push(`Duplicate project slug: ${project.slug}`);
  }
  slugs.add(project.slug);

  if (project.thumbnail) {
    const thumbPath = path.join(publicDir, project.thumbnail.replace(/^\//, ''));
    if (!fs.existsSync(thumbPath)) {
      errors.push(`Missing thumbnail for ${project.slug}: ${thumbPath}`);
    }
  }

  for (const screen of project.screens || []) {
    if (screen.src) {
      const screenPath = path.join(publicDir, screen.src.replace(/^\//, ''));
      if (!fs.existsSync(screenPath)) {
        errors.push(`Missing screen asset for ${project.slug}: ${screenPath}`);
      }
    }
  }
}

// 3. Verify all expertise evidenceSlugs resolve cleanly
for (const panel of PROFILE.expertise) {
  for (const slug of panel.evidenceSlugs) {
    if (!slugs.has(slug)) {
      errors.push(`Expertise panel ${panel.index} references unknown project slug: ${slug}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Portfolio verification failed:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`Verified ${PROJECTS.length} projects, ${PROFILE.expertise.length} expertise panels, and all public assets.`);
