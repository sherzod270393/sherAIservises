import { promises as fs } from 'fs';
import path from 'path';
import type {
  CaseStudy,
  LeadStatus,
  LeadSubmission,
  ProductOffering,
  ServiceItem,
} from '@/types';

const writeQueues = new Map<string, Promise<unknown>>();

function withWriteLock<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const previous = writeQueues.get(key) ?? Promise.resolve();
  const next = previous.then(fn, fn);
  writeQueues.set(
    key,
    next.catch(() => undefined)
  );
  return next;
}

const resolveDataDir = (): string => {
  const envDir = process.env.DATA_DIR;
  if (envDir && envDir.trim().length > 0) {
    return path.isAbsolute(envDir)
      ? envDir
      : path.resolve(process.cwd(), envDir);
  }
  return path.resolve(process.cwd(), 'data');
};

const ensureDir = async (dirPath: string): Promise<void> => {
  await fs.mkdir(dirPath, { recursive: true });
};

const readJsonFile = async <T>(fileName: string, fallback: T): Promise<T> => {
  const dir = resolveDataDir();
  await ensureDir(dir);
  const filePath = path.join(dir, fileName);

  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') {
      await writeJsonFile(fileName, fallback);
      return fallback;
    }
    throw err;
  }
};

const writeJsonFile = async <T>(fileName: string, data: T): Promise<void> => {
  const dir = resolveDataDir();
  await ensureDir(dir);
  const filePath = path.join(dir, fileName);
  const uniq = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const tmpPath = `${filePath}.${uniq}.tmp`;

  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tmpPath, filePath);
};

export interface OfferingsStore {
  services: ServiceItem[];
  products: ProductOffering[];
}

export const storage = {
  async getCases(onlyPublished = true): Promise<CaseStudy[]> {
    const cases = await readJsonFile<CaseStudy[]>('cases.json', []);
    const sorted = [...cases].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return onlyPublished ? sorted.filter((c) => c.published) : sorted;
  },

  async getCaseBySlug(slug: string): Promise<CaseStudy | null> {
    const cases = await readJsonFile<CaseStudy[]>('cases.json', []);
    return cases.find((c) => c.slug === slug) ?? null;
  },

  async createCase(newCase: CaseStudy): Promise<CaseStudy> {
    return withWriteLock('cases.json', async () => {
      const cases = await readJsonFile<CaseStudy[]>('cases.json', []);
      const exists = cases.some((c) => c.slug === newCase.slug);
      if (exists) {
        throw new Error('CASE_SLUG_EXISTS');
      }
      cases.unshift(newCase);
      await writeJsonFile('cases.json', cases);
      return newCase;
    });
  },

  async updateCase(
    slug: string,
    patch: Partial<Omit<CaseStudy, 'id' | 'slug' | 'createdAt'>>
  ): Promise<CaseStudy | null> {
    return withWriteLock('cases.json', async () => {
      const cases = await readJsonFile<CaseStudy[]>('cases.json', []);
      const idx = cases.findIndex((c) => c.slug === slug);
      if (idx === -1) return null;

      cases[idx] = { ...cases[idx], ...patch, slug: cases[idx].slug };
      await writeJsonFile('cases.json', cases);
      return cases[idx];
    });
  },

  async deleteCase(slug: string): Promise<boolean> {
    return withWriteLock('cases.json', async () => {
      const cases = await readJsonFile<CaseStudy[]>('cases.json', []);
      const next = cases.filter((c) => c.slug !== slug);
      if (next.length === cases.length) return false;
      await writeJsonFile('cases.json', next);
      return true;
    });
  },

  async getOfferings(): Promise<OfferingsStore> {
    return readJsonFile<OfferingsStore>('offerings.json', {
      services: [],
      products: [],
    });
  },

  async getLeads(): Promise<LeadSubmission[]> {
    const leads = await readJsonFile<LeadSubmission[]>('leads.json', []);
    return [...leads].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  async createLead(lead: LeadSubmission): Promise<LeadSubmission> {
    return withWriteLock('leads.json', async () => {
      const leads = await readJsonFile<LeadSubmission[]>('leads.json', []);
      leads.unshift(lead);
      await writeJsonFile('leads.json', leads);
      return lead;
    });
  },

  async updateLeadStatus(
    id: string,
    status: LeadStatus
  ): Promise<LeadSubmission | null> {
    return withWriteLock('leads.json', async () => {
      const leads = await readJsonFile<LeadSubmission[]>('leads.json', []);
      const idx = leads.findIndex((l) => l.id === id);
      if (idx === -1) return null;

      leads[idx] = { ...leads[idx], status };
      await writeJsonFile('leads.json', leads);
      return leads[idx];
    });
  },

  async healthCheck(): Promise<{ ok: boolean; dataDir: string }> {
    const dir = resolveDataDir();
    await ensureDir(dir);
    return { ok: true, dataDir: dir };
  },
};
