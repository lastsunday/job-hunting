export function regionFromSelection(names: string[] = []) {
  if (names.length < 2) return '';
  const province = names[0];
  const city = names[1];
  const district = names[2];
  const municipality = province.endsWith('市') && (city === '市辖区' || city === '县');
  const directAdmin = city === '省直辖县级行政区划' || city === '自治区直辖县级行政区划';
  const cityName = municipality ? province : directAdmin ? district : city;
  const normalize = (name: string) =>
    name.replace(/(特别行政区|自治区|自治州|地区|省|市|区|县)$/, '');
  const parts = [cityName, municipality || !directAdmin ? district : null]
    .filter((name): name is string => Boolean(name))
    .map(normalize);
  return [...new Set(parts)].join(' ');
}

export function regionFeedback(
  region: string,
  input: string,
  selection: string[],
  total: number,
  loading: boolean
) {
  if (!region && selection.length > 0) {
    return selection.length === 1
      ? '仅选省份不筛选，请继续选择城市'
      : '请选择区县以筛选职位';
  }
  const current = loading ? '查询中…' : `${region || '全部地区'} · ${total} 个职位`;
  return input.trim() !== region
    ? `${current} · 输入未提交，点击筛选应用`
    : current;
}
