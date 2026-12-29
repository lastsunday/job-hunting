import { expect, test } from 'vitest';
import { getJobMapBounds } from '../../entrypoints/admin/src/components/jobMapBounds';

test('地图边界覆盖本页所有有效职位坐标', () => {
  expect(getJobMapBounds([
    { longitude: 114.05, latitude: 22.55 },
    { longitude: 113.93, latitude: 22.54 },
  ])).toEqual([[113.93, 22.54], [114.05, 22.55]]);
});

test('忽略缺失坐标，无坐标时不调整到无效边界', () => {
  expect(getJobMapBounds([
    { longitude: null, latitude: 22.5 },
    { longitude: 114, latitude: undefined },
    { longitude: NaN, latitude: 22 },
  ])).toBeNull();
  expect(getJobMapBounds([{ longitude: 113.9, latitude: 22.5 }]))
    .toEqual([[113.9, 22.5], [113.9, 22.5]]);
});

test('保留数据库返回的数字字符串坐标并转换为数字边界', () => {
  expect(getJobMapBounds([
    { longitude: '114.05', latitude: '22.55' },
    { longitude: '113.93', latitude: '22.54' },
    { longitude: '', latitude: 22.5 },
  ])).toEqual([[113.93, 22.54], [114.05, 22.55]]);
});
