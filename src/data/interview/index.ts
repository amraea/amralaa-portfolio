import type { IvItem, IvRow } from '../../lib/interview';
import { toRow } from '../../lib/interview';
import level1 from './level-1.json';
import level2 from './level-2.json';
import level3 from './level-3.json';
import level4 from './level-4.json';
import level5 from './level-5.json';
import level6 from './level-6.json';

/** The starting bank, in the order it is shown. The admin panel can override it from Supabase. */
export const interviewItems = [level1, level2, level3, level4, level5, level6].flat() as IvItem[];
export const interviewRows: IvRow[] = interviewItems.map((item, index) => toRow(item, index + 1));
