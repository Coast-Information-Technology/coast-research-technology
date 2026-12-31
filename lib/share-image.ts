export function shareImage(path: string) {
  return new URL(path, process.env.CRT_MEDIA_ORIGIN || "https://coastresearchtechnology.com").href;
}
