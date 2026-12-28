const settings = document.querySelector<HTMLElement>('[data-analytics-id]');
const controls = settings?.querySelector<HTMLElement>('[data-analytics-controls]');
const statusMessage = settings?.querySelector<HTMLElement>('[data-analytics-status]');
const id = settings?.dataset.analyticsId;

if (id && controls && statusMessage) {
  const storageKey = 'ome-analytics-consent';
  const disableKey = `ga-disable-${id}` as const;
  const browser = window as Window & { dataLayer?: unknown[] };
  let sdkLoaded = false;

  const applyConsent = (granted: boolean) => {
    Reflect.set(window, disableKey, !granted);
    statusMessage.textContent = granted ? 'アクセス解析は有効です。' : 'アクセス解析は無効です。';

    if (!granted) {
      const analyticsCookies = ['_ga', `_ga_${id.slice(2)}`];
      const domains = new Set(['', `; Domain=${location.hostname}`, '; Domain=omerailwaypark.com']);
      for (const name of analyticsCookies) {
        for (const domain of domains) {
          document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
        }
      }
      return;
    }

    if (sdkLoaded) return;
    sdkLoaded = true;
    const dataLayer = (browser.dataLayer ??= []);
    function gtag(..._args: unknown[]) {
      dataLayer.push(arguments);
    }
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    gtag('js', new Date());
    gtag('config', id, { allow_google_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.append(script);
  };

  let granted = false;
  try {
    granted = localStorage.getItem(storageKey) === 'granted';
  } catch {
    // The controls still work when the browser blocks storage.
  }
  applyConsent(granted);
  for (const button of controls.querySelectorAll<HTMLButtonElement>('[data-analytics-choice]')) {
    button.addEventListener('click', () => {
      const choice = button.dataset.analyticsChoice === 'granted' ? 'granted' : 'denied';
      try {
        localStorage.setItem(storageKey, choice);
      } catch {
        // The choice still applies to this page.
      }
      applyConsent(choice === 'granted');
    });
  }
  controls.hidden = false;
}

export {};
