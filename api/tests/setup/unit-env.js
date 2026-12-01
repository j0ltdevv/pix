// Unit tests must never reach a database: point every connection string at an unreachable
// host. This setup file runs before `common.js`, i.e. before anything from `src/` reads the
// configuration.
process.env.DATABASE_URL = 'postgres://should.not.reach.db.in.unit.tests';
process.env.JOBS_DATABASE_URL = 'postgres://should.not.reach.db.in.unit.tests';
process.env.DATAMART_DATABASE_URL = 'postgres://should.not.reach.db.in.unit.tests';
process.env.DATAWAREHOUSE_DATABASE_URL = 'postgres://should.not.reach.db.in.unit.tests';
process.env.REDIS_URL = '';
