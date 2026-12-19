export function isCallWarningPage(path: string) {
  return /^\/(account\/(sign-in|sign-up|forgot-password)|checkout|orders\/[^/]+)\/?$/.test(path);
}
