export function getRegionTerms(region) {
    return region?.trim().split(/\s+/).filter(Boolean) ?? [];
}

export function getRegionWhereSql(terms) {
    return terms.map((_, index) =>
        ` AND strpos(lower(concat_ws(' ', t1.job_location_name, t1.job_address)), lower( $${index + 1})) > 0`
    ).join('');
}
