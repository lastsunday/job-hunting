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
