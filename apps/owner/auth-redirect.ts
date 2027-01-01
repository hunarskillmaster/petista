export function safeRedirectPath(value: string | null | undefined) {
  if (!value?.startsWith('/') || value.startsWith('//') || value.includes('\\')) return null;
  try {
    const destination = new URL(value, 'https://petista.invalid');
    return `${destination.pathname}${destination.search}${destination.hash}`;
  } catch {
    return null;
  }
}
