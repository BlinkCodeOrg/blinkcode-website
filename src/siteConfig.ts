const version = '1.4.5';
const releaseBaseUrl = `https://github.com/BlinkCodeOrg/BlinkCode/releases/download/v${version}`;
const setupName = `BlinkCode-Setup-${version}-x64.exe`;
const portableName = `BlinkCode-Portable-${version}-x64.exe`;

export const siteConfig = {
  version,
  repositoryUrl: 'https://github.com/BlinkCodeOrg/BlinkCode',
  releasesUrl: 'https://github.com/BlinkCodeOrg/BlinkCode/releases',
  issuesUrl: 'https://github.com/BlinkCodeOrg/BlinkCode/issues',
  licenseUrl: 'https://github.com/BlinkCodeOrg/BlinkCode/blob/main/LICENSE',
  releaseUrl: `https://github.com/BlinkCodeOrg/BlinkCode/releases/tag/v${version}`,
  setupName,
  portableName,
  setupUrl: `${releaseBaseUrl}/${setupName}`,
  portableUrl: `${releaseBaseUrl}/${portableName}`,
} as const;
