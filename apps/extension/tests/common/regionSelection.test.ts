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

test('自治州和同名市区使用简短且不重复的搜索词', () => {
  expect(regionFromSelection(['云南省', '大理白族自治州', '大理市'])).toBe('大理');
  expect(regionFromSelection(['湖北省', '恩施土家族苗族自治州', '恩施市'])).toBe('恩施');
  expect(regionFromSelection(['新疆维吾尔自治区', '伊犁哈萨克自治州', '伊宁市'])).toBe('伊犁 伊宁');
  expect(regionFromSelection(['新疆维吾尔自治区', '和田地区', '和田市'])).toBe('和田');
});
