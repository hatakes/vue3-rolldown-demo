<template>
  <div class="app">
    <aside class="sidebar">
      <div class="brand">
        <span class="logo">RD</span>
        <div>
          <h1>Rolldown 管理台</h1>
          <p>Vue3 + Mock 数据</p>
        </div>
      </div>
      <nav class="menu">
        <button class="active">概览</button>
        <button>订单中心</button>
        <button>客户管理</button>
        <button>营销活动</button>
        <button>系统设置</button>
      </nav>
      <div class="sidebar-footer">
        <p>今日在线</p>
        <strong>128 人</strong>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <div>
          <h2>早上好，管理员 👋</h2>
          <p>实时同步经营数据，帮助你做出更快决策。</p>
        </div>
        <div class="topbar-actions">
          <button class="ghost">生成报告</button>
          <button class="primary">新建工单</button>
        </div>
      </header>

      <section class="kpi-grid">
        <article v-for="item in kpis" :key="item.label" class="kpi-card">
          <div class="kpi-label">{{ item.label }}</div>
          <div class="kpi-value">{{ item.value }}</div>
          <div class="kpi-trend">{{ item.trend }}</div>
        </article>
      </section>

      <section class="content-grid">
        <div class="panel">
          <div class="panel-header">
            <h3>重点订单</h3>
            <button class="link">查看全部</button>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>订单号</th>
                <th>客户</th>
                <th>状态</th>
                <th>金额</th>
                <th>更新时间</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in tableRows" :key="row.id">
                <td>{{ row.id }}</td>
                <td>{{ row.customer }}</td>
                <td>
                  <span class="status">{{ row.status }}</span>
                </td>
                <td>{{ row.amount }}</td>
                <td>{{ row.updatedAt }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="panel side-panel">
          <div>
            <h3>快捷入口</h3>
            <div class="card-list">
              <div v-for="action in quickActions" :key="action.title" class="mini-card">
                <h4>{{ action.title }}</h4>
                <p>{{ action.desc }}</p>
              </div>
            </div>
          </div>

          <div class="notice">
            <h3>系统公告</h3>
            <div v-for="notice in notices" :key="notice.title" class="notice-item">
              <strong>{{ notice.title }}</strong>
              <p>{{ notice.content }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { kpis, notices, quickActions, tableRows } from './mock/data.js';
</script>

<style scoped>
:global(body) {
  margin: 0;
  font-family: 'Inter', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #f4f6fb;
  color: #1f2a44;
}

.app {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 100vh;
}

.sidebar {
  background: #111827;
  color: #e5e7eb;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 32px 24px;
}

.brand {
  display: flex;
  gap: 16px;
  align-items: center;
}

.logo {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #5b8cff, #7c4dff);
  font-weight: 700;
  color: #fff;
}

.brand h1 {
  margin: 0;
  font-size: 18px;
}

.brand p {
  margin: 4px 0 0;
  font-size: 12px;
  color: #9ca3af;
}

.menu {
  display: grid;
  gap: 12px;
  margin-top: 40px;
}

.menu button {
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  cursor: pointer;
}

.menu button.active,
.menu button:hover {
  background: rgba(255, 255, 255, 0.08);
}

.sidebar-footer {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 16px;
}

.sidebar-footer p {
  margin: 0;
  font-size: 12px;
  color: #9ca3af;
}

.sidebar-footer strong {
  font-size: 24px;
}

.main {
  padding: 32px 40px 48px;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 24px 28px;
  border-radius: 20px;
  box-shadow: 0 16px 40px rgba(31, 42, 68, 0.08);
}

.topbar h2 {
  margin: 0 0 6px;
}

.topbar p {
  margin: 0;
  color: #6b7280;
}

.topbar-actions {
  display: flex;
  gap: 12px;
}

button.primary {
  border: none;
  background: #4f46e5;
  color: #fff;
  padding: 10px 18px;
  border-radius: 12px;
  cursor: pointer;
}

button.ghost {
  border: 1px solid #e5e7eb;
  background: #fff;
  padding: 10px 18px;
  border-radius: 12px;
  cursor: pointer;
}

.kpi-grid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.kpi-card {
  background: #fff;
  border-radius: 18px;
  padding: 20px;
  box-shadow: 0 12px 30px rgba(31, 42, 68, 0.06);
}

.kpi-label {
  color: #6b7280;
  font-size: 13px;
}

.kpi-value {
  font-size: 24px;
  font-weight: 600;
  margin-top: 6px;
}

.kpi-trend {
  margin-top: 8px;
  font-size: 12px;
  color: #10b981;
}

.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-top: 24px;
}

.panel {
  background: #fff;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 16px 40px rgba(31, 42, 68, 0.08);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.panel-header h3 {
  margin: 0;
}

button.link {
  border: none;
  background: transparent;
  color: #4f46e5;
  cursor: pointer;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.data-table th,
.data-table td {
  text-align: left;
  padding: 10px 6px;
  border-bottom: 1px solid #f3f4f6;
}

.status {
  background: #eef2ff;
  color: #4338ca;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
}

.side-panel {
  display: grid;
  gap: 20px;
}

.card-list {
  display: grid;
  gap: 12px;
  margin-top: 12px;
}

.mini-card {
  background: #f9fafb;
  border-radius: 14px;
  padding: 14px;
}

.mini-card h4 {
  margin: 0 0 6px;
  font-size: 14px;
}

.mini-card p {
  margin: 0;
  font-size: 12px;
  color: #6b7280;
}

.notice {
  border-top: 1px solid #f3f4f6;
  padding-top: 12px;
}

.notice-item {
  margin-top: 12px;
}

.notice-item strong {
  display: block;
  font-size: 13px;
}

.notice-item p {
  margin: 4px 0 0;
  font-size: 12px;
  color: #6b7280;
}

@media (max-width: 1100px) {
  .app {
    grid-template-columns: 1fr;
  }

  .sidebar {
    flex-direction: row;
    align-items: center;
    gap: 24px;
  }

  .menu {
    grid-auto-flow: column;
    margin-top: 0;
  }

  .main {
    padding: 24px;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }
}
</style>
