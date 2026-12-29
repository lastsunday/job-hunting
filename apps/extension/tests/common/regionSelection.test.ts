import { expect, test } from 'vitest';
import { regionFeedback, regionFromSelection } from '../../entrypoints/admin/src/pages/assistant/regionSelection';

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
  expect(regionFromSelection(['湖北省', '省直辖县级行政区划'])).toBe('');
  expect(regionFromSelection(['湖北省', '省直辖县级行政区划', '仙桃市'])).toBe('仙桃');
});

test('同名市区不重复筛选，但自治州保留民族名称以免误匹配', () => {
  expect(regionFromSelection(['新疆维吾尔自治区', '和田地区', '和田市'])).toBe('和田');
  expect(regionFromSelection(['青海省', '海南藏族自治州'])).toBe('海南藏族');
});

test('编辑尚未提交的地区时明确显示仍在生效的筛选', () => {
  expect(regionFeedback('深圳', '广州', ['广东省', '深圳市'], 12, false))
    .toBe('深圳 · 12 个职位 · 输入未提交，点击筛选应用');
  expect(regionFeedback('广州', '广州', [], 8, false)).toBe('广州 · 8 个职位');
  expect(regionFeedback('深圳', '深圳 ', [], 12, false)).toBe('深圳 · 12 个职位');
  expect(regionFeedback('', '', ['广东省'], 20, false))
    .toBe('仅选省份不筛选，请继续选择城市');
});
