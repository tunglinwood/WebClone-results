setCookie = function (name, maxAge = undefined, domain = undefined) {
  maxAge = maxAge? `; max-Age=${maxAge}`: "";
  domain = domain? `; domain=${domain}`: "";
  document.cookie = `${name}=true; path=/${maxAge}${domain}`;
};
