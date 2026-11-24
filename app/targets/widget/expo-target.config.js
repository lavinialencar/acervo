/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = (config) => ({
  type: 'widget',
  icon: '../../assets/icon.png',
  frameworks: ['SwiftUI', 'WidgetKit'],
  deploymentTarget: '16.0', // widget de tela de bloqueio (accessory families) é iOS 16+
  entitlements: {
    // mesmo App Group do app (app.json, ios.entitlements), pra ler o que a
    // ficha de emergência salvou.
    'com.apple.security.application-groups': config.ios.entitlements['com.apple.security.application-groups'],
  },
});
