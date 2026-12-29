import { PGlite } from '@electric-sql/pglite';
import { expect, test } from 'vitest';
import { getRegionTerms, getRegionWhereSql } from '@/entrypoints/offscreen/worker/service/regionFilter';

test('组合地区查询与分页总数一致', async () => {
  const db = new PGlite();
  try {
    await db.exec(`CREATE TABLE job (job_location_name text, job_address text);
      INSERT INTO job VALUES ('深圳', '南山区'), ('深圳·南山', null), ('深圳', '福田区'), ('广州', null), ('Hong Kong', 'Central')`);
    for (const [region, count] of [['深圳 南山', 2], ['深圳', 3], ['hong kong central', 1], ['北京', 0], ['', 5], ['%', 0]]) {
      const terms = getRegionTerms(region);
      const where = getRegionWhereSql(terms).replace(/^ AND /, ' WHERE ');
      const sql = `SELECT * FROM job AS t1 ${where}`;
      const result = await db.query(`${sql} LIMIT 1`, terms);
      const total = await db.query(`SELECT count(*) AS total FROM (${sql}) AS rows`, terms);
      expect(result.rows).toHaveLength(Math.min(count, 1));
      expect(Number(total.rows[0].total)).toBe(count);
    }
  } finally {
    await db.close();
  }
});
