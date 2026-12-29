import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import JobItemCard from '../../entrypoints/admin/src/components/JobItemCard';
import type { JobData } from '../../entrypoints/admin/src/data/JobData';

vi.stubGlobal('useState', React.useState);

const job = {
  id: 'job-1', name: '前端工程师', url: 'https://example.com',
  company: { name: '测试公司', companyTagList: [] },
  platform: 'BOSS', skillTagList: [], welfareTagList: [], jobTagList: [],
  desc: '', location: '深圳', address: '南山区',
} as JobData;

test('没有标签保存回调的地图职位卡片不展示不可用的编辑入口', () => {
  const html = renderToStaticMarkup(<JobItemCard data={job} onLocate={() => {}} />);
  expect(html).toContain('前端工程师');
  expect(html).not.toContain('编辑职位标签');
  expect(html).not.toContain('>编辑<');
  expect(html).not.toContain('定位');
});

test('提供标签编辑回调时保留编辑入口', () => {
  const html = renderToStaticMarkup(<JobItemCard data={job} onLocate={() => {}}
    validJobId={async () => true} validCompanyName={async () => true}
    getAllTagFunction={async () => []} onJobTagSave={async () => {}}
    onCompanyTagSave={async () => {}} />);
  expect(html).toContain('>编辑<');
});

test('有坐标的职位仍可定位', () => {
  const html = renderToStaticMarkup(<JobItemCard
    data={{ ...job, longitude: 113.93, latitude: 22.54 }}
    onLocate={() => {}}
  />);
  expect(html).toContain('定位');
});
