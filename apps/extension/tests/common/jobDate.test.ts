import { expect, test } from 'vitest';
import { getJobDateKind, getUnknownJobDateLabel } from '../../entrypoints/admin/src/components/jobDate';

test('猎聘职位日期是刷新时间，不能标为发布时间', () => {
  expect(getJobDateKind('LIEPIN')).toBe('最近刷新');
  expect(getUnknownJobDateLabel('LIEPIN')).toBe('刷新时间未知');
});

test('其他平台仍以发布日期标注', () => {
  expect(getJobDateKind('JOBSDB')).toBe('发布');
  expect(getUnknownJobDateLabel('JOBSDB')).toBe('发布时间未知');
});
