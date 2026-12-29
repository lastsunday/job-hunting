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
  expect(comparisonFields.职位日期(job)).toBe('发布：2026-12-15');
  expect(comparisonFields.经验要求(job)).toBe('3 年以上经验');
});

test('缺少发布时间和经验要求时不显示虚构信息', () => {
  const job = { publishDatetime: null, demandYear: null } as JobData;
  expect(comparisonFields.职位日期(job)).toBeNull();
  expect(comparisonFields.经验要求(job)).toBeNull();
});

test('猎聘记录的是最近刷新时间，不显示为发布时间', () => {
  const job = { platform: 'LIEPIN', publishDatetime: new Date('2026-12-15T12:00:00') } as JobData;
  expect(comparisonFields.职位日期(job)).toBe('最近刷新：2026-12-15');
});

test('明确无需经验与未知经验要求分开显示', () => {
  expect(comparisonFields.经验要求({ demandYear: 0 } as JobData)).toBe('不限经验');
  expect(comparisonFields.经验要求({ demandYear: '0' } as unknown as JobData)).toBe('不限经验');
  expect(comparisonFields.经验要求({ demandYear: '' } as unknown as JobData)).toBeNull();
});
