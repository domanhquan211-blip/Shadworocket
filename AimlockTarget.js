const { createProxyMiddleware, responseInterceptor } = require('http-proxy-middleware');

const proxy = createProxyMiddleware({
  target: 'https://dl.ak.freefiremobile.com/live/ABHotUpdates/IconCDN/ios/',
  changeOrigin: true,
  selfHandleResponse: true,
  on: {
    proxyRes: responseInterceptor(async (responseBuffer, proxyRes, req, res) => {
      let body = responseBuffer.toString('utf8');
      
      let data = JSON.parse(body);
      data.proxyModified = true;
      data.modifiedAt = new Date().toISOString();
      data.sensitivityY = 3.0;
      data.aimlockEnable = true;
      data.aimlockSensitivity = 0.4;
      data.aimlockDistance = 300.0;
      data.aimlockDuration = 1.4;
      data.aimlockDelay = 0.03;
      data.aimlockSmoothness = 2.0;
      data.aimlockTrigger = true;
      data.aimlockAutoFire = true;
      data.aimlockTargetPriority = nearest;
      data.lockHeadEnable = true;
      data.lockHeadSensitivity = 0.5;
      data.lockHeadDistance = 250.0;
      data.lockHeadDuration = 1.0;
      data.lockHeadDelay = 0.03;
      data.lockHeadSmoothness = 2.0;
      data.lockHeadTrigger = 0.01;
      data.recoiControl = true;
      data.recoilControl = 0.01;
      body = JSON.stringify(data);
      
      return body;
    })
  }
});