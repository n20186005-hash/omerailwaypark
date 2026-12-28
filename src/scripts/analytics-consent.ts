const settings = document.querySelector<HTMLElement>('[data-analytics-id]');
const controls = settings?.querySelector<HTMLElement>('[data-analytics-controls]');
const statusMessage = settings?.querySelector<HTMLElement>('[data-analytics-status]');
const id = settings?.dataset.analyticsId;
const productionOrigins = ['https://omerailwaypark.com', 'https://www.omerailwaypark.com'];

if (id && controls && statusMessage) {
  if (productionOrigins.includes(location.origin)) {
    setUpConsent(id, controls, statusMessage);
  } else {
    statusMessage.textContent = 'プレビュー環境ではアクセス解析を読み込みません。';
  }
}

function setUpConsent(id: string, controls: HTMLElement, status: HTMLElement) {
  const choiceKey = 'ome-analytics-consent-v2';
  const grantPrefix = 'granted:';
  const vetoKey = 'ome-analytics-session-veto';
  const disableKey = `ga-disable-${id}`;
  const browser = window as Window & { dataLayer?: unknown[] };
  const off = 'アクセス解析は無効です。';
  const denied = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
  const granted = { ...denied, analytics_storage: 'granted' };
  let sdkRequested = false;
  let active = false;
  let memoryVeto = false;
  let channel: BroadcastChannel | undefined;

  Reflect.set(window, disableKey, true);

  function gtag(..._args: unknown[]) {
    (browser.dataLayer ??= []).push(arguments);
  }

  function startAnalytics() {
    if (active) return;
    active = true;
    Reflect.set(window, disableKey, false);
    status.textContent = 'アクセス解析は有効です。';

    if (sdkRequested) {
      gtag('consent', 'update', granted);
      return;
    }
    sdkRequested = true;
    gtag('consent', 'default', denied);
    gtag('consent', 'update', granted);
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.append(script);
  }

  function stopAnalytics(message = off) {
    Reflect.set(window, disableKey, true);
    if (active) gtag('consent', 'update', denied);
    active = false;
    status.textContent = message;
    clearAnalyticsCookies();
  }

  function rememberVeto() {
    memoryVeto = true;
    try {
      sessionStorage.setItem(vetoKey, 'denied');
      return sessionStorage.getItem(vetoKey) === 'denied';
    } catch {
      return false;
    }
  }

  function syncConsent() {
    if (memoryVeto) return;
    try {
      if (sessionStorage.getItem(vetoKey) === 'denied') {
        stopAnalytics('このタブではアクセス解析を停止しています。');
      } else if (localStorage.getItem(choiceKey)?.startsWith(grantPrefix)) {
        startAnalytics();
      } else {
        stopAnalytics();
      }
    } catch {
      stopAnalytics('設定を読み込めないため、アクセス解析は無効です。');
    }
  }

  function allow() {
    try {
      sessionStorage.removeItem(vetoKey);
      if (sessionStorage.getItem(vetoKey) !== null) throw new Error('Could not clear the session veto');
      const grant = grantPrefix + crypto.randomUUID();
      localStorage.setItem(choiceKey, grant);
      if (localStorage.getItem(choiceKey) !== grant) throw new Error('Could not verify the saved grant');
      memoryVeto = false;
      startAnalytics();
    } catch {
      const saved = rememberVeto();
      stopAnalytics(saved
        ? '許可を保存できなかったため、このタブではアクセス解析を停止しています。'
        : '許可を保存できません。このページで解析は停止しています。再読み込みの前に、このサイトのデータを削除してください。');
    }
  }

  function refuse() {
    stopAnalytics();
    const sessionSaved = rememberVeto();
    let permanentSaved = false;
    try {
      localStorage.setItem(choiceKey, 'denied');
      permanentSaved = localStorage.getItem(choiceKey) === 'denied';
    } catch {
      // If writing is blocked, try removing the previous grant.
    }
    if (!permanentSaved) {
      try {
        localStorage.removeItem(choiceKey);
        permanentSaved = localStorage.getItem(choiceKey) === null;
      } catch {
        // The session or memory veto remains in effect.
      }
    }
    if (permanentSaved) return;

    channel?.postMessage('denied');
    status.textContent = sessionSaved
      ? '停止しました。設定を保存できないため、このタブを閉じると以前の設定が復元される場合があります。'
      : 'このページでは停止しました。設定を保存できません。再読み込みの前に、ブラウザーでこのサイトのデータを削除してください。';
  }

  try {
    channel = new BroadcastChannel(vetoKey);
    channel.addEventListener('message', event => {
      if (event.data !== 'denied') return;
      const saved = rememberVeto();
      stopAnalytics(saved
        ? '別のタブで解析を停止しました。このタブでは停止を保持します。'
        : '別のタブで解析を停止しました。設定を保存できません。再読み込みの前に、このサイトのデータを削除してください。');
    });
  } catch {
    // The storage event and pageshow still synchronize saved settings.
  }

  window.addEventListener('storage', event => {
    if (event.key !== choiceKey && event.key !== null) return;
    if (event.newValue?.startsWith(grantPrefix)) {
      syncConsent();
    } else {
      stopAnalytics();
    }
  });
  window.addEventListener('pageshow', syncConsent);

  controls.querySelector('[data-analytics-choice="granted"]')?.addEventListener('click', allow);
  controls.querySelector('[data-analytics-choice="denied"]')?.addEventListener('click', refuse);
  syncConsent();
  controls.hidden = false;
}

function clearAnalyticsCookies() {
  try {
    const names = document.cookie.split(';').map(cookie => cookie.trim().split('=', 1)[0])
      .filter(name => /^_(?:ga(?:_|$)|gid$|gat(?:_|$)|gac_)/.test(name));
    const domains = new Set(['', `; Domain=${location.hostname}`, '; Domain=omerailwaypark.com']);
    const paths = new Set(['/']);
    for (const { index } of location.pathname.matchAll(/\//g)) {
      if (!index) continue;
      paths.add(location.pathname.slice(0, index));
      paths.add(location.pathname.slice(0, index + 1));
    }
    paths.add(location.pathname);
    for (const name of names) {
      for (const domain of domains) {
        for (const path of paths) {
          document.cookie = `${name}=; Max-Age=0; Path=${path}${domain}`;
        }
      }
    }
  } catch {
    // Cookie access may be blocked independently of the consent setting.
  }
}

export {};
