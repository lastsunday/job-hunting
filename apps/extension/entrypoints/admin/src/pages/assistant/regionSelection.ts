const ethnicNames = '朝鲜|土家|苗|藏|羌|彝|布依|侗|哈尼|壮|傣|白|景颇|傈僳|回|蒙古|柯尔克孜|哈萨克';
const autonomousPrefecture = new RegExp(`(?:${ethnicNames})(?:族)?(?:${ethnicNames})(?:族)?自治州$|(?:${ethnicNames})(?:族)?自治州$`);

export function regionFromSelection(names: string[] = []) {
  if (names.length < 2) return '';
  const province = names[0];
  const city = names[1];
  const district = names[2];
  const municipality = province.endsWith('市') && (city === '市辖区' || city === '县');
  const directAdmin = city === '省直辖县级行政区划' || city === '自治区直辖县级行政区划';
  const cityName = municipality ? province : directAdmin ? district : city;
  const normalize = (name: string) =>
    name.replace(autonomousPrefecture, '').replace(/(特别行政区|自治区|自治州|地区|省|市|区|县)$/, '');
  const parts = [cityName, municipality || !directAdmin ? district : null]
    .filter((name): name is string => Boolean(name))
    .map(normalize);
  return [...new Set(parts)].join(' ');
}
