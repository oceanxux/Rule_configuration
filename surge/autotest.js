// autotest.js
// Surge 引擎启动 / 配置重载后，主动触发自动策略组测速，避免策略面板长时间空白。
// 由模块「自动测速填充」通过 engine-started、profile-reloaded 事件调用。
const GROUPS = [
  "🇭🇰 香港",
  "🇨🇳 台湾",
  "🇯🇵 日本",
  "🇰🇷 韩国",
  "🇸🇬 新加坡",
  "⚡ 自动选择"
];

let index = 0;

function runNext() {
  if (index >= GROUPS.length) {
    $done();
    return;
  }
  const group = GROUPS[index++];
  $httpAPI("POST", "/v1/policy_groups/test", { group_name: group }, function (resp) {
    console.log("[auto-test] " + group + " -> " + JSON.stringify(resp));
    runNext();
  });
}

runNext();
