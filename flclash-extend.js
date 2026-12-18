function main(config) {
  // 规则：CN 直连，其余走节点选择组
  const extraRules = [
    "GEOSITE,CN,DIRECT",
    "GEOIP,CN,DIRECT",
    "MATCH,选择节点!!!",
  ];
  config.rules = extraRules.concat(config.rules || []);

  // 收集所有代理节点名称
  const proxyNames = (config.proxies || []).map((p) => p.name);
  
  if (proxyNames.length > 0) {
    config["proxy-groups"] = config["proxy-groups"] || [];
    
    // ========== 自动测速选最快节点 ==========
    config["proxy-groups"].push({
      name: "自动选择最快!!!",
      type: "url-test",          // Clash 内置自动测速选优类型
      url: "http://www.gstatic.com/generate_204", // 测速目标地址（通用204测试页）
      interval: 900,             // 测速间隔，单位：秒（每15分钟重新测速一次）
      tolerance: 50,             // 延迟容差，单位：毫秒，差值超过50ms才切换节点
      lazy: true,                // 仅在该组被使用时才启动测速，节省资源
      proxies: proxyNames,       // 纳入测速的所有节点
    });

    // ========== 手动选择组（新增自动模式作为首选项） ==========
    config["proxy-groups"].push({
      name: "选择节点!!!",
      type: "select",
      // 把「自动选择最快」放在第一位，默认启用自动测速
      proxies: ["自动选择最快!!!", ...proxyNames],
    });
  }
  
  return config;
}
