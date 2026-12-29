import { expect, test } from 'vitest';
import { formatExperience } from '../../entrypoints/admin/src/components/experience';

test('保留明确的不限经验和年数要求', () => {
  expect(formatExperience(0)).toBe('不限经验');
  expect(formatExperience('0')).toBe('不限经验');
  expect(formatExperience(3)).toBe('3 年以上经验');
});

test('缺少或无效的经验要求不推断年数', () => {
  expect(formatExperience(null)).toBeNull();
  expect(formatExperience('')).toBeNull();
  expect(formatExperience('未知')).toBeNull();
});
