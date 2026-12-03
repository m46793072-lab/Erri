-- Run in SQL Editor as administrator after migration + seed.
select kompetensi,tipe,count(*) from public.smp_bank_soal group by 1,2 order by 1,2;
select count(*) as modules from public.smp_materi;
select tablename,rowsecurity from pg_tables where schemaname='public' and tablename like 'smp_%';
select has_table_privilege('authenticated','public.smp_bank_soal','SELECT') as direct_key_access_must_be_false,has_function_privilege('authenticated','public.smp_detail(uuid)','EXECUTE') as internal_rpc_must_be_false;
-- End-to-end: create 2 teachers and 2 anonymous student accounts using UI;
-- verify class isolation, wrong class code, 30 distinct questions and count by type/competence;
-- submit correct and incorrect samples; compare score, restart, try accessing another teacher's report;
-- ensure expired submissions use last saved server draft. Test all in a nonproduction project.
