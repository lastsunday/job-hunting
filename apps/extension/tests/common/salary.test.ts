import { expect, test } from 'vitest';
import { formatSalary } from '../../entrypoints/admin/src/components/salary';

test('按实际发薪月数计算，未知时按 12 薪估算', () => {
  expect(
    formatSalary({ salaryMin: 10000, salaryMax: 20000, salaryTotalMonth: 13 })
      .annual,
  ).toBe('约 13–26 万/年（13 薪）');
  expect(
    formatSalary({ salaryMin: 10000, salaryMax: 10000, salaryTotalMonth: null })
      .annual,
  ).toBe('约 12 万/年（按 12 薪估算）');
});

test('薪资缺失和只提供一端', () => {
  expect(
    formatSalary({ salaryMin: null, salaryMax: null, salaryTotalMonth: null })
      .annual,
  ).toBe('年薪未知');
  expect(
    formatSalary({ salaryMin: 10000, salaryMax: null, salaryTotalMonth: null })
      .monthly,
  ).toBe('10,000 起 元');
});
