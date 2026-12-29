import { expect, test } from 'vitest';
import { regionFromSelection } from '../../entrypoints/admin/src/pages/assistant/regionSelection';

test('省市区选择去除不在职位地址中的行政后缀', () => {
  expect(regionFromSelection(['广东省', '深圳市', '南山区'])).toBe('深圳 南山');
  expect(regionFromSelection(['广东省', '深圳市'])).toBe('深圳');
});

test('直辖市忽略市辖区占位，省份仅用于选择城市', () => {
  expect(regionFromSelection(['北京市', '市辖区', '朝阳区'])).toBe('北京 朝阳');
  expect(regionFromSelection(['北京市', '市辖区'])).toBe('北京');
  expect(regionFromSelection(['广东省'])).toBe('');
});

test('清空级联选择不会崩溃', () => {
  expect(regionFromSelection(undefined)).toBe('');
  expect(regionFromSelection([])).toBe('');
});

test('县和省直辖县级行政区划不作为地名', () => {
  expect(regionFromSelection(['重庆市', '县', '巫溪县'])).toBe('重庆 巫溪');
  expect(regionFromSelection(['湖北省', '省直辖县级行政区划', '仙桃市'])).toBe('仙桃');
});
