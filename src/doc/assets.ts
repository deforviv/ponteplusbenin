const files = import.meta.glob('../assets/images/*.jpg', { eager: true, import: 'default' }) as Record<string, string>

const byName: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  byName[path.split('/').pop()!.replace('.jpg', '')] = url
}

export function img(name: string): string {
  const url = byName[name]
  if (!url) throw new Error(`Image introuvable : ${name}`)
  return url
}
