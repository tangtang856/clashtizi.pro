/* ClashTizi 机场节点知识库 — 极简原生交互脚本（主题切换 / 移动端菜单 / 联络弹窗 / 返回顶部） */
(function () {
  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('clashtizi-theme', next);
      } catch (err) {}
    });
  }

  var drawer = document.getElementById('mobile-drawer');
  var openBtn = document.getElementById('mobile-menu-open');
  var closeBtn = document.getElementById('mobile-menu-close');
  var backdrop = document.getElementById('mobile-drawer-backdrop');

  function closeDrawer() {
    if (!drawer || !openBtn) return;
    drawer.removeAttribute('open');
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.focus();
  }

  function openDrawer() {
    if (!drawer || !openBtn) return;
    drawer.setAttribute('open', '');
    openBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  // 联络我们弹窗（动态注入，兼容 file:// 与线上部署，无外部依赖）
  var contactTrigger = document.getElementById('contact-modal-trigger');
  var contactPageHref = contactTrigger ? contactTrigger.getAttribute('href') : 'contact.html';

  var modal = document.createElement('div');
  modal.className = 'contact-modal';
  modal.id = 'contact-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'contact-modal-title');
  modal.innerHTML =
    '<div class="contact-modal-backdrop" data-close-contact></div>' +
    '<div class="contact-modal-panel">' +
      '<div class="contact-modal-head">' +
        '<div>' +
          '<span class="badge">官方联络渠道</span>' +
          '<h2 id="contact-modal-title">联络我们</h2>' +
        '</div>' +
        '<button type="button" class="icon-btn contact-modal-close" data-close-contact aria-label="关闭联络窗口">✕</button>' +
      '</div>' +
      '<p class="contact-modal-desc">欢迎就内容勘误、资料更新、收录建议或商务合作与我们联系。请选择下方任意渠道，我们将尽快回复。</p>' +
      '<div class="contact-channels">' +
        '<div class="contact-channel-card">' +
          '<div class="contact-channel-top">' +
            '<div class="contact-channel-icon contact-icon-gmail" aria-hidden="true">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>' +
            '</div>' +
            '<div class="contact-channel-meta">' +
              '<strong>Gmail 电子邮箱</strong>' +
              '<span>xintangtang888@gmail.com</span>' +
            '</div>' +
          '</div>' +
          '<div class="contact-channel-actions">' +
            '<a class="btn btn-primary" href="mailto:xintangtang888@gmail.com?subject=%E6%9D%A5%E8%87%AA%20clashtizi.pro%20%E7%9A%84%E5%92%A8%E8%AF%A2">发送邮件 →</a>' +
            '<button type="button" class="btn btn-secondary" data-copy="xintangtang888@gmail.com">复制邮箱</button>' +
          '</div>' +
        '</div>' +
        '<div class="contact-channel-card">' +
          '<div class="contact-channel-top">' +
            '<div class="contact-channel-icon contact-icon-tg" aria-hidden="true">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>' +
            '</div>' +
            '<div class="contact-channel-meta">' +
              '<strong>Telegram 联络</strong>' +
              '<span>@xintangtang</span>' +
            '</div>' +
          '</div>' +
          '<div class="contact-channel-actions">' +
            '<a class="btn btn-primary" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 Telegram →</a>' +
            '<button type="button" class="btn btn-secondary" data-copy="@xintangtang">复制账号</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p class="contact-modal-note">温馨提示：本站仅提供知识整理与选型参考，不直接运营任何订阅账号；如需账单、节点或售后支持，请联系对应服务商官网客服。</p>' +
      '<div class="contact-modal-foot"><a href="' + contactPageHref + '">查看完整联系说明页面 →</a></div>' +
    '</div>';
  document.body.appendChild(modal);

  function openContact() {
    modal.setAttribute('open', '');
    var btn = modal.querySelector('[data-close-contact].contact-modal-close');
    if (btn) btn.focus();
  }

  function closeContact() {
    modal.removeAttribute('open');
    if (contactTrigger) contactTrigger.focus();
  }

  if (contactTrigger) {
    contactTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      openContact();
    });
  }

  modal.addEventListener('click', function (e) {
    var target = e.target;
    if (target && target.closest && target.closest('[data-close-contact]')) {
      closeContact();
      return;
    }
    var copyBtn = target && target.closest ? target.closest('[data-copy]') : null;
    if (copyBtn) {
      var val = copyBtn.getAttribute('data-copy');
      var orig = copyBtn.textContent;
      function done() {
        copyBtn.textContent = '已复制 ✓';
        setTimeout(function () { copyBtn.textContent = orig; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(done).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta);
        done();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal.hasAttribute('open')) closeContact();
      else if (drawer && drawer.hasAttribute('open')) closeDrawer();
    }
  });

  // 为全站表格自动写入 data-label，方便小屏无滚动条卡片堆叠显示
  var tables = document.querySelectorAll('.table-wrap table');
  for (var t = 0; t < tables.length; t++) {
    var headers = tables[t].querySelectorAll('thead th');
    var labels = [];
    for (var h = 0; h < headers.length; h++) {
      labels.push((headers[h].textContent || '').trim());
    }
    var rows = tables[t].querySelectorAll('tbody tr');
    for (var r = 0; r < rows.length; r++) {
      var cells = rows[r].querySelectorAll('td');
      for (var c = 0; c < cells.length; c++) {
        if (labels[c] && !cells[c].getAttribute('data-label')) {
          cells[c].setAttribute('data-label', labels[c]);
        }
      }
    }
  }

  // 轻量返回顶部按钮
  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', '返回页面顶部');
  topBtn.textContent = '↑ 顶部';
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(topBtn);

  function updateTopBtn() {
    if (window.scrollY > 360) topBtn.classList.add('is-visible');
    else topBtn.classList.remove('is-visible');
  }
  window.addEventListener('scroll', updateTopBtn, { passive: true });
  updateTopBtn();
})();
