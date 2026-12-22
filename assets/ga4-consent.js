"use strict";
(() => {
  const tag = document.currentScript;
  const id = tag?.dataset.measurementId;
  if (!/^G-[A-Z0-9]+$/.test(id || "")) return;

  const key = "sk-google-analytics-choice-v1";
  const allowed = {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  };
  const denied = {...allowed, analytics_storage: "denied"};
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  let started = false;
  let banner;
  let preferenceButton;

  function create(tagName, cls, text) {
    const element = document.createElement(tagName);
    if (cls) element.className = cls;
    if (text) element.textContent = text;
    return element;
  }

  function enableAnalytics() {
    if (started || choice !== "allow") return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", denied);
    window.gtag("consent", "update", allowed);
    window.gtag("js", new Date());
    window.gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const google = document.createElement("script");
    google.async = true;
    google.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    google.dataset.skOptionalAnalytics = "true";
    document.head.appendChild(google);
  }

  function clearAnalyticsCookies() {
    for (const item of document.cookie.split(";")) {
      const name = item.trim().split("=")[0];
      if (!/^_ga(?:_|$)/.test(name)) continue;
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + location.hostname + "; SameSite=Lax";
    }
  }

  function choose(value) {
    const wasStarted = started;
    choice = value;
    try { localStorage.setItem(key, choice); } catch (_) {}
    if (value === "allow") enableAnalytics();
    else if (wasStarted) {
      window["ga-disable-" + id] = true;
      window.gtag?.("consent", "update", denied);
      clearAnalyticsCookies();
      location.reload();
      return;
    } else clearAnalyticsCookies();
    banner.hidden = true;
    preferenceButton.setAttribute("aria-expanded", "false");
  }

  banner = create("section", "ga4-consent");
  banner.id = "ga4-consent";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-labelledby", "ga4-consent-title");
  const copy = create("div", "ga4-consent-copy");
  const heading = create("strong", "", "Optional Google Analytics");
  heading.id = "ga4-consent-title";
  const description = create("p", "", "Allow Google Analytics to help measure page visits and site usage. You can decline or change this choice anytime in Analytics preferences.");
  copy.append(heading, description);
  const actions = create("div", "ga4-consent-actions");
  const decline = create("button", "ga4-consent-button", "Decline");
  decline.type = "button";
  decline.addEventListener("click", () => choose("deny"));
  const accept = create("button", "ga4-consent-button", "Allow analytics");
  accept.type = "button";
  accept.addEventListener("click", () => choose("allow"));
  actions.append(decline, accept);
  banner.append(copy, actions);

  const preferences = create("div", "ga4-preferences");
  preferenceButton = create("button", "ga4-preferences-button", "Analytics preferences");
  preferenceButton.type = "button";
  preferenceButton.setAttribute("aria-controls", "ga4-consent");
  preferenceButton.setAttribute("aria-expanded", "false");
  preferenceButton.addEventListener("click", () => {
    banner.hidden = !banner.hidden;
    preferenceButton.setAttribute("aria-expanded", String(!banner.hidden));
    if (!banner.hidden) decline.focus({preventScroll: true});
  });
  preferences.append(preferenceButton);
  const footer = document.querySelector("footer");
  if (footer) footer.insertAdjacentElement("afterend", preferences);
  else document.body.append(preferences);
  document.body.append(banner);
  banner.hidden = choice === "allow" || choice === "deny";
  preferenceButton.setAttribute("aria-expanded", String(!banner.hidden));
  if (choice === "allow") enableAnalytics();
})();
