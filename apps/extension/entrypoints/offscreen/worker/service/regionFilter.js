export function getRegionTerms(region) {
    return region?.trim().split(/\s+/).filter(Boolean) ?? [];
}

export function getRegionWhereSql(terms) {
    return terms.map((_, index) =>
        ` AND strpos(concat_ws(' ', t1.job_location_name, t1.job_address), $${index + 1}) > 0`
    ).join('');
}
