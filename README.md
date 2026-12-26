# Christmas · 星河粒子圣诞树

个人展示用互动 3D 星河粒子圣诞树（基于 Three.js + MediaPipe Hands，已获原作者充分授权改造，移除了原署名与赞赏内容）。

## 本地运行

```bash
npm install
npm run dev
npm test
npm run build
```

## Vercel 部署

1. 在 Vercel 导入本仓库，框架选择 **Vite**（`vercel.json` 已配置构建命令 `npm run build` 与输出目录 `dist`）。
2. 在 Vercel 项目设置中绑定你的 `christmas` 子域名。
3. 在「Project → Settings → Environment Variables」配置下方 Supabase 变量后重新部署。

## 自有 Supabase 分享后端

已配置到「选举」组织下的 `christmas` 项目（`laljxgalprmylwkhxzui`，新加坡区 `ap-southeast-1`）：

- 前端 `src/config/supabase.js` 已预置项目 URL 与 publishable key；如需切换项目，可用 Vercel 环境变量 `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` 覆盖（见 `.env.example`）。
- 数据库脚本 `supabase/tree-share.sql` 已执行（8 张表、1 个事务 RPC、私有桶 `tree-share-photos`）。
- Edge Function `tree-share` 已以 `--no-verify-jwt` 方式部署并通过冒烟测试。
- 如需重建后端，步骤见 [supabase/README.md](./supabase/README.md)。
