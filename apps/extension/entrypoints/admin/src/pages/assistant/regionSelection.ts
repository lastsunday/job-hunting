export function regionFromSelection(names: string[] = []) {
  if (names.length < 2) return '';
  const province = names[0];
  const city = names[1];
  const district = names[2];
  const municipality = city === '市辖区';
  const cityName = municipality ? province : city;
  const normalize = (name: string) =>
    name.replace(/(特别行政区|自治区|自治州|地区|省|市|区|县)$/, '');
  return [cityName, district].filter(Boolean).map(normalize).join(' ');
}
