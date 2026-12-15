export function extractFileKey(link: string): string | null {
  try {
    const url = new URL(link);

    if (url.hostname !== "figma.com" && url.hostname !== "www.figma.com") {
      return null;
    }

    // '/design/ZiBH2WTjrmTycnS5s3fG5a/Hndff.tkn'.split('/')
    // -> ['', 'design', 'ZiBH2WTjrmTycnS5s3fG5a', 'Hndff.tkn']
    // url.pathname.split('/') returns:
    // index:   0     1          2                        3
    // value: ['', 'design', 'ZiBH2WTjrmTycnS5s3fG5a', 'Hndff.tkn']
    const [, type, key] = url.pathname.split("/");

    if ((type === "design" || type === "file") && key) {
      return key;
    }

    return null;
  } catch {
    return null;
  }
}
