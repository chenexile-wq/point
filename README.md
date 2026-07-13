<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>大学开局档案</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="cover-shell" data-home-view aria-label="大学开局档案首页">
    <button class="exit-explore" type="button" aria-hidden="true">退出探索</button>

    <section class="hero-copy" aria-labelledby="page-title">
      <div class="paper-plane" aria-hidden="true">
        <svg viewBox="0 0 120 54" role="img">
          <path d="M4 40 C28 10, 62 11, 84 32 S111 43, 116 10" />
          <path d="M83 13 112 4 101 31 94 19 83 13Z" />
        </svg>
      </div>

      <p class="eyebrow">Freshman Opening Archive</p>
      <h1 id="page-title">大学开局档案</h1>
      <p class="subtitle">你的大学生活，不止从报到开始</p>
      <p class="intro">生成属于你的新生数字画像与校园开局路线</p>

      <div class="hand-underline" aria-hidden="true"></div>

      <div class="actions">
        <button class="btn btn-primary" type="button" data-start-test>
          <span>开始生成我的开局档案</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" />
          </svg>
        </button>
        <button class="btn btn-secondary" type="button" data-enter-explore>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z" />
            <path d="M9 4v14M15 6v14" />
          </svg>
          <span>先逛逛校园地图</span>
        </button>
      </div>

      <div class="sparkles" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
    </section>

    <section class="map-side" aria-label="校园地图探索">
      <div class="map-frame" data-map-frame>
        <div class="map-art">
          <img src="assets/campus-map.png" alt="校园地图" class="campus-map" draggable="false">
          <div class="map-texture" aria-hidden="true"></div>
          <div class="hotspot-layer" data-hotspot-layer aria-label="校园地点热点"></div>
          <article class="place-card" data-place-card aria-live="polite" hidden>
            <button class="place-close" type="button" aria-label="关闭地点详情">×</button>
            <p class="place-tag" data-place-tag></p>
            <h2 data-place-name></h2>
            <p data-place-description></p>
            <strong>新生建议</strong>
            <p data-place-tip></p>
          </article>
        </div>
      </div>

      <article class="identity-card" data-identity-card tabindex="0" role="button" aria-expanded="false">
        <div class="identity-ornament moon" aria-hidden="true"></div>
        <div class="avatar" aria-hidden="true">
          <svg viewBox="0 0 80 80">
            <circle cx="40" cy="32" r="16" />
            <path d="M18 68c5-17 39-17 44 0" />
            <path d="M27 31c8-11 22-11 30 0" />
          </svg>
        </div>
        <p class="card-kicker">你的开局身份</p>
        <h2 data-preview-name>地图已读乱走者</h2>
        <div class="stats" aria-label="身份属性">
          <span>探索力 <strong>91</strong></span>
          <span>社交值 <strong>64</strong></span>
        </div>
        <p class="identity-meme" data-preview-meme>路线不一定对，气势一定到位。</p>
        <div class="identity-tags" data-preview-tags><span>探索欲拉满</span><span>导航仅供参考</span><span>路线全靠缘分</span></div>
        <p class="hidden-stamp" data-preview-hidden-title>隐藏称号：大学生活试运行中</p>
        <p class="route-title">推荐路线</p>
        <p class="route">图书馆 → 体育场 → 一食堂</p>
        <p class="identity-more">先走出去，再在路上建立方向。</p>
      </article>
    </section>
  </main>

  <section class="test-shell" data-test-view hidden aria-label="校园场景测试">
    <header class="test-topbar">
      <button class="btn btn-secondary test-home" type="button" data-return-home>
        <span>返回首页</span>
      </button>
      <div class="test-progress" aria-label="测试进度">
        <span data-progress-label>第 1 / 8 题</span>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" data-progress-fill></div>
        </div>
      </div>
    </header>

    <div class="test-layout">
      <aside class="route-panel" aria-label="路线进度">
        <p class="eyebrow">Campus Route</p>
        <h2>开局路线</h2>
        <ol class="route-steps" data-route-steps></ol>
      </aside>

      <article class="question-card" aria-live="polite">
        <p class="question-tag" data-question-tag></p>
        <h2 data-question-title></h2>
        <p class="question-scene" data-question-scene></p>
        <div class="option-list" data-option-list></div>
        <p class="selection-hint" data-selection-hint>请选择一个答案后继续。</p>
        <div class="question-actions">
          <button class="btn btn-secondary" type="button" data-prev-question>上一题</button>
          <button class="btn btn-primary" type="button" data-next-question>下一题</button>
        </div>
      </article>
    </div>
  </section>

  <div class="modal-backdrop" data-finish-modal hidden>
    <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="finish-title">
      <button class="modal-close" type="button" aria-label="关闭弹窗" data-finish-close>×</button>
      <p class="modal-mark">Stage 03</p>
      <h2 id="finish-title">你的开局档案正在生成</h2>
      <p class="finish-identity" data-finish-identity>地图已读乱走者</p>
      <p class="hidden-stamp" data-finish-hidden-title>隐藏称号：大学生活试运行中</p>
      <p data-finish-copy>下一阶段将根据你的8个选择生成身份、属性和推荐路线。</p>
      <button class="btn btn-secondary modal-share" type="button" data-share-placeholder>查看分享卡占位</button>
      <button class="btn btn-primary modal-confirm" type="button" data-finish-home>回到首页</button>
    </section>
  </div>

  <script src="hotspot-data.js"></script>
  <script src="question-data.js"></script>
  <script src="identity-content.js"></script>
  <script src="app.js"></script>
</body>
</html>



