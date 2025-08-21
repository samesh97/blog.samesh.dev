
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/samesh.dev/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/samesh.dev"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 508, hash: '0293c7670be24007224a60235ab63cfefe880d5ed7e853bd58c648664b1800be', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1021, hash: '97d2cf26cc97faef46fc80091140883669762a9afef2ce5608f6bd39566f48e0', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 20856, hash: 'e845f3f613f2ce6aee03f2e7b1b30d35d789802b04e757a5479f24023651167f', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
