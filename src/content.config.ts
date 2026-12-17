import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const contentRoot = fileURLToPath(new URL('./content/', import.meta.url));

// Astro's built-in glob/file loaders currently fail in this project's Vite
// module runner (`require is not defined`), so keep a minimal JSON loader.
const jsonDirectory = (directory) => async () => {
  const collectionDirectory = resolve(contentRoot, directory);
  const files = (await readdir(collectionDirectory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .sort();

  return Promise.all(files.map(async (filename) => ({
    id: filename.slice(0, -'.json'.length),
    ...JSON.parse(await readFile(resolve(collectionDirectory, filename), 'utf8')),
  })));
};

const profile = defineCollection({
  loader: jsonDirectory('profile'),
  schema: z.object({
    name: z.string(),
    professionalHeadline: z.string(),
    shortBio: z.string(),
    location: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    linkedin: z.string().url().optional(),
    github: z.string().url().optional(),
    resume: z.string().optional(),
    availability: z.string().optional(),
    portrait: z.string().optional(),
    impactMetrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
      context: z.string().optional(),
    })),
  }),
});

const experience = defineCollection({
  loader: jsonDirectory('experience'),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    location: z.string().optional(),
    startDate: z.string(),
    endDate: z.string().optional(),
    currentRole: z.boolean(),
    summary: z.string().optional(),
    responsibilities: z.array(z.string()),
    achievements: z.array(z.string()),
    technologies: z.array(z.string()),
    relatedProjects: z.array(reference('projects')),
    companyAr: z.string().optional(),
    roleAr: z.string().optional(),
    summaryAr: z.string().optional(),
    responsibilitiesAr: z.array(z.string()).optional(),
  }),
});

const projects = defineCollection({
  loader: jsonDirectory('projects'),
  schema: z.object({
    title: z.string(),
    category: z.enum(['production', 'analytics', 'initiative', 'poc', 'hackathon', 'experimental', 'enterprise-application']),
    status: z.enum(['completed', 'in-progress', 'planned']).optional(),
    deploymentStatus: z.enum(['production', 'non-production']).optional(),
    developmentContext: z.string().optional(),
    featured: z.boolean(),
    order: z.number(),
    shortDescription: z.string(),
    businessContext: z.string().optional(),
    challenge: z.string().optional(),
    solution: z.string().optional(),
    myRole: z.string().optional(),
    teamContext: z.string().optional(),
    technologies: z.array(z.string()),
    impact: z.string().optional(),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
      unit: z.string().optional(),
      context: z.string().optional(),
    })),
    coverImage: z.string().optional(),
    gallery: z.array(z.string()),
    date: z.string().optional(),
    organization: z.string().optional(),
    linkedinUrl: z.string().url().optional(),
    githubUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    lessonsLearned: z.array(z.string()),
  }),
});

const certifications = defineCollection({
  loader: jsonDirectory('certifications'),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    issueDate: z.string().optional(),
    expiryDate: z.string().optional(),
    credentialId: z.string().optional(),
    credentialUrl: z.string().url().optional(),
    featured: z.boolean(),
    logo: z.string().optional(),
    relatedSkills: z.array(reference('skills')),
  }),
});

const education = defineCollection({
  loader: jsonDirectory('education'),
  schema: z.object({
    institution: z.string(),
    qualification: z.string(),
    fieldOfStudy: z.string().optional(),
    location: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    summary: z.string().optional(),
    relatedSkills: z.array(reference('skills')),
  }),
});

const skills = defineCollection({
  loader: jsonDirectory('skills'),
  schema: z.object({
    name: z.string(),
    category: z.enum([
      'SAP Finance',
      'Business Process & Implementation',
      'Data & Analytics',
      'BTP & Applied AI',
    ]),
    exposure: z.enum(['professional-experience', 'project-experience', 'hands-on-exposure', 'positioning']),
    evidence: z.string().optional(),
    order: z.number(),
  }),
});

const programs = defineCollection({
  loader: jsonDirectory('programs'),
  schema: z.object({
    title: z.string(),
    type: z.enum(['program', 'award', 'achievement', 'participation']),
    organization: z.string().optional(),
    location: z.string().optional(),
    date: z.string().optional(),
    summary: z.string(),
    teamContext: z.string().optional(),
    relatedProjects: z.array(reference('projects')),
    url: z.string().url().optional(),
  }),
});

// Blog articles and SAP FI lessons are Markdown files edited through Pages CMS.
// Drafts are rendered on the preview build only (SITE_ENV=preview or `pnpm dev`).
const blogCategories = [
  'SAP FI',
  'SAP CO',
  'S/4HANA Finance',
  'Finance & Controlling',
  'Data & Analytics',
  'Career & Learning',
  'ERP & SAP',
  'Egyptian Accounting Standards',
  'IFRS',
  'Cost & Industrial Accounting',
  'Commercial Accounting',
  'Digital Transformation',
  'Financial Reporting',
  'Financial Analysis',
] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(blogCategories),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['en', 'ar']).default('en'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const courses = defineCollection({
  loader: jsonDirectory('courses'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    order: z.number(),
    lang: z.enum(['en', 'ar']).default('en'),
    draft: z.boolean().default(false),
  }),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    course: reference('courses'),
    module: z.string(),
    moduleOrder: z.number(),
    order: z.number(),
    duration: z.string().optional(),
    tcodes: z.array(z.string()).default([]),
    lang: z.enum(['en', 'ar']).default('en'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    visual: z.object({
      kind: z.enum(['flow', 'relationship', 'comparison', 'journal', 'sequence', 'decision', 'timeline']),
      title: z.string().min(1),
      caption: z.string().min(1),
      items: z.array(z.object({ label: z.string().min(1), detail: z.string().min(1).optional() })).min(2),
    }).optional(),
    draft: z.boolean().default(false),
  }),
});

// Free SAP FICO resources: cheat sheets, guides, real-work cases and tips.
const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.enum(['cheat-sheet', 'guide', 'cases', 'tips']),
    order: z.number(),
    updated: z.coerce.date(),
    lang: z.enum(['en', 'ar']).default('en'),
    draft: z.boolean().default(false),
  }),
});

// Editable home page text and section switches (Pages CMS: Site settings > Home page).
// Every text is optional: an empty value falls back to the built-in wording in HomePage.astro.
const homeText = z.object({
  expertise: z.array(z.string()).optional(),
}).catchall(z.string().optional());
const home = defineCollection({
  loader: jsonDirectory('home'),
  schema: z.object({
    sections: z.object({
      about: z.boolean().default(true),
      expertise: z.boolean().default(true),
      work: z.boolean().default(true),
      experience: z.boolean().default(true),
      credentials: z.boolean().default(true),
      writing: z.boolean().default(true),
      contact: z.boolean().default(true),
      latestPosts: z.number().int().min(0).max(6).default(3),
    }).default({}),
    en: homeText.default({}),
    ar: homeText.default({}),
  }),
});

export const collections = {
  home,
  resources,
  blog,
  courses,
  lessons,
  profile,
  experience,
  projects,
  certifications,
  education,
  skills,
  programs,
};
