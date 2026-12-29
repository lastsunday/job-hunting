import { expect, test } from 'vitest';
import { comparisonFields } from '../../entrypoints/admin/src/pages/assistant/JobComparison';
import type { JobData } from '../../entrypoints/admin/src/data/JobData';

test('对比展示来源、发布时间和经验要求', () => {
  const job = {
    platform: 'JOBSDB',
    publishDatetime: new Date('2026-12-15T12:00:00'),
    demandYear: 3,
  } as JobData;
  expect(comparisonFields.招聘平台(job)).toBe('JobsDB');
  expect(comparisonFields.发布时间(job)).toBe('2026-12-15');
  expect(comparisonFields.经验要求(job)).toBe('3 年以上');
});

test('缺少发布时间和经验要求时不显示虚构信息', () => {
  const job = { publishDatetime: null, demandYear: 0 } as JobData;
  expect(comparisonFields.发布时间(job)).toBeNull();
  expect(comparisonFields.经验要求(job)).toBeNull();
});
