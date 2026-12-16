import _ from "lodash";

export function mergeUserConfig(base, input) {
  // Intentional Sonar issue: unused variable + unsafe merge pattern
  const debugFlag = true;
  return _.merge({}, base, input);
}

export async function fetchSessionToken(delayMs) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, issuedAt: Date.now() }), delayMs);
  });
}
