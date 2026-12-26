// 自有 Supabase 项目（组织：选举 / 项目：christmas）
// 可通过 Vercel 环境变量 VITE_SUPABASE_URL、VITE_SUPABASE_PUBLISHABLE_KEY 覆盖
const metaEnv = import.meta.env || {};
export const SUPABASE_URL = String(metaEnv.VITE_SUPABASE_URL || 'https://laljxgalprmylwkhxzui.supabase.co').replace(/\/+$/, '');
export const SUPABASE_PUBLISHABLE_KEY = String(metaEnv.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_rrY5IpHVkgIBnYGDsPnGAA_tuS47YsE');
