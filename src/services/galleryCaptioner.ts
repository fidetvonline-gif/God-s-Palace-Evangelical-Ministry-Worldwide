import fs from 'node:fs/promises';
import path from 'node:path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  classifyGalleryCategory,
  type FacebookPhotoItem,
  type GalleryCategory,
} from '../utils/facebookGalleryLogic.js';

interface CachedPhotoCaptionEntry {
  caption: string;
  category: GalleryCategory;
  updatedAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CAPTIONS_CACHE_FILE = path.join(DATA_DIR, 'gallery-captions-cache.json');

let memoryCaptionCache: Record<string, CachedPhotoCaptionEntry> | null = null;
let cachedClient: { apiKey: string; client: GoogleGenAI } | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;
  if (!cachedClient || cachedClient.apiKey !== apiKey) {
    cachedClient = {
      apiKey,
      client: new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      }),
    };
  }
  return cachedClient.client;
}

async function loadCaptionCache(): Promise<Record<string, CachedPhotoCaptionEntry>> {
  if (memoryCaptionCache) return memoryCaptionCache;
  try {
    const raw = await fs.readFile(CAPTIONS_CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Record<string, CachedPhotoCaptionEntry>;
    if (parsed && typeof parsed === 'object') {
      memoryCaptionCache = parsed;
      return memoryCaptionCache;
    }
  } catch {
    // Initialize clean cache
  }
  memoryCaptionCache = {};
  return memoryCaptionCache;
}

async function saveCaptionCache(cache: Record<string, CachedPhotoCaptionEntry>): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CAPTIONS_CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
}

async function describePhotoViaGemini(
  ai: GoogleGenAI,
  photoFilePath: string,
): Promise<{ caption: string; category: GalleryCategory } | null> {
  try {
    const buffer = await fs.readFile(photoFilePath);
    if (buffer.length < 512 || buffer.length > 5_000_000) return null;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: buffer.toString('base64'),
            },
          },
          {
            text: [
              "Write a warm, natural 1-to-2 sentence photo caption for this Facebook church photo from God's Palace Evangelical Ministry Worldwide (GPEMWW).",
              'If any event banner, poster text, programme title (such as Global Valiant Women Conference, Service of Delight, Upperroom Experience, Bible Study, Deliverance & Prophetic Service), or fellowship activity is visible in the image, accurately reflect it in the caption.',
              'Also classify it into exactly one category: "Events & Programmes", "Services & Worship", or "Congregation & Members".',
            ].join('\n'),
          },
        ],
      },
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            caption: { type: Type.STRING },
            category: {
              type: Type.STRING,
              enum: ['Events & Programmes', 'Services & Worship', 'Congregation & Members'],
            },
          },
          required: ['caption', 'category'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      caption?: string;
      category?: GalleryCategory;
    };
    const caption = typeof parsed.caption === 'string' ? parsed.caption.trim() : '';
    const category =
      parsed.category === 'Events & Programmes' ||
      parsed.category === 'Services & Worship' ||
      parsed.category === 'Congregation & Members'
        ? parsed.category
        : classifyGalleryCategory(caption);

    if (caption.length >= 12 && caption.length <= 280) {
      return { caption, category };
    }
    return null;
  } catch {
    return null;
  }
}

export async function enrichMissingPhotoCaptions(
  photos: FacebookPhotoItem[],
  resolveThumbPath: (photoId: string) => string | null,
): Promise<FacebookPhotoItem[]> {
  const cache = await loadCaptionCache();
  const ai = getGeminiClient();
  let dirty = false;

  const fallbackLabels = [
    'Church programme announcement & ministry fellowship post shared on the official GPEMWW Facebook page.',
    'Sanctuary gathering and worship highlight posted on God’s Palace Evangelical Ministry Worldwide Facebook.',
    'Church members, brethren, and ministry workers in joyful fellowship following service.',
    'Special event flyer and prophetic service update from our Global Headquarters sanctuary.',
    'Praise, prayer, and Word celebration captured from GPEMWW’s official ministry updates.',
  ];

  const out: FacebookPhotoItem[] = [];
  for (let i = 0; i < photos.length; i++) {
    const item = photos[i];
    // Preserve authentic Facebook post captions verbatim whenever Facebook provided raw text
    if (item.rawCaption && item.rawCaption.trim().length > 8) {
      out.push(item);
      continue;
    }

    const cached = cache[item.id];
    if (cached && cached.caption) {
      out.push({
        ...item,
        caption: cached.caption,
        category: cached.category,
      });
      continue;
    }

    if (ai) {
      const thumbPath = resolveThumbPath(item.id);
      if (thumbPath) {
        const described = await describePhotoViaGemini(ai, thumbPath);
        if (described) {
          cache[item.id] = {
            caption: described.caption,
            category: described.category,
            updatedAt: new Date().toISOString(),
          };
          dirty = true;
          out.push({
            ...item,
            caption: described.caption,
            category: described.category,
          });
          continue;
        }
      }
    }

    // Distinct non-repetitive contextual fallback if neither Facebook caption nor Gemini key exists
    const distinctCaption = fallbackLabels[i % fallbackLabels.length];
    out.push({
      ...item,
      caption: distinctCaption,
      category: classifyGalleryCategory(distinctCaption),
    });
  }

  if (dirty) {
    await saveCaptionCache(cache).catch(() => {});
  }

  return out;
}
