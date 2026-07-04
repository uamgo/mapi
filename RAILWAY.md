# madeAPI (mapi)

基于 one-api 的 AI 接口编排平台，前端已 rebranding 为 **madeAPI**。

## Railway 部署

1. 登录 [Railway](https://railway.app)，新建项目 → **Deploy from GitHub repo**
2. 选择仓库 `coderwar021/mapi`
3. Railway 会自动识别根目录 `Dockerfile` 并完成构建
4. 在 **Variables** 中配置环境变量：

| 变量 | 说明 | 示例 |
|------|------|------|
| `SESSION_SECRET` | 会话密钥（必填，随机字符串） | `your-random-secret-here` |
| `PORT` | 端口（Railway 通常自动注入，一般无需手动设置） | `3000` |
| `TZ` | 时区 | `Asia/Shanghai` |
| `SQL_DSN` | 数据库连接（可选，不设置则使用 SQLite） | MySQL/PostgreSQL DSN |
| `THEME` | 前端主题 | `default` / `air` / `berry` |

5. **持久化存储（推荐）**：在 Railway 服务中添加 Volume，挂载到 `/data`（SQLite 与本地数据默认写入此目录）
6. 部署完成后，在 **Settings → Networking** 生成公网域名即可访问

## 本地开发

```bash
# 后端
go run main.go

# 前端（default 主题）
cd web/default && npm install && npm start
```

## 默认账号

首次启动后使用 `root` / `123456` 登录，请立即修改密码。
