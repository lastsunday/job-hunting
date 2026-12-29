import type { JobData } from '../data/JobData';

type Salary = Pick<JobData, 'salaryMin' | 'salaryMax' | 'salaryTotalMonth'> &
  Partial<Pick<JobData, 'platform'>>;

export function formatSalary(job: Salary) {
  const currency = job.platform === 'JOBSDB' ? '港元' : '元';
  const min =
    job.salaryMin == null || job.salaryMin === '' ? NaN : Number(job.salaryMin);
  const max =
    job.salaryMax == null || job.salaryMax === '' ? NaN : Number(job.salaryMax);
  const months = Number(job.salaryTotalMonth);
  const hasMonths = Number.isFinite(months) && months > 0;
  const range = (factor: number) => {
    const format = (value: number) =>
      (value * factor).toLocaleString('zh-CN', { maximumFractionDigits: 2 });
    if (min > 0 && max > 0 && min <= max) {
      return min === max ? format(min) : `${format(min)}–${format(max)}`;
    }
    if (min > 0 && !(max > 0)) return `${format(min)} 起`;
    if (max > 0 && !(min > 0)) return `最高 ${format(max)}`;
    return null;
  };
  const monthly = range(1);
  if (!monthly) return { monthly: '未注明', annual: '年薪未知' };
  const annual = range((hasMonths ? months : 12) / 10000);
  return {
    monthly: `${monthly} ${currency}`,
    annual: `约 ${annual} 万${currency}/年（${hasMonths ? months + ' 薪' : '按 12 薪估算'}）`,
  };
}
