import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_CMS_DATA } from "./default-data";
import type { CmsDatabase, ContactEnquiry, PublicCmsData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "cms.json");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(
      DATA_FILE,
      JSON.stringify(DEFAULT_CMS_DATA, null, 2),
      "utf-8"
    );
  }
}

export async function readCmsDatabase(): Promise<CmsDatabase> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  const parsed = JSON.parse(raw) as Partial<CmsDatabase>;
  return {
    site: { ...DEFAULT_CMS_DATA.site, ...(parsed.site ?? {}) },
    services:
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services
        : DEFAULT_CMS_DATA.services,
    portfolio:
      Array.isArray(parsed.portfolio) ? parsed.portfolio : DEFAULT_CMS_DATA.portfolio,
    testimonials: Array.isArray(parsed.testimonials)
      ? parsed.testimonials
      : DEFAULT_CMS_DATA.testimonials,
    enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
  };
}

export async function readPublicCmsData(): Promise<PublicCmsData> {
  const db = await readCmsDatabase();
  return {
    site: db.site,
    services: db.services,
    portfolio: db.portfolio,
    testimonials: db.testimonials,
  };
}

export async function writeCmsDatabase(nextData: CmsDatabase): Promise<void> {
  const operation = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpFile = path.join(DATA_DIR, `cms.${Date.now()}.tmp`);
    await fs.writeFile(tmpFile, JSON.stringify(nextData, null, 2), "utf-8");
    await fs.rename(tmpFile, DATA_FILE);
  });
  writeQueue = operation.catch(() => undefined);
  await operation;
}

export async function appendEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const db = await readCmsDatabase();
  db.enquiries = [enquiry, ...db.enquiries];
  await writeCmsDatabase(db);
}
