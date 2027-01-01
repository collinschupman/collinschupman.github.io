import { existsSync } from 'node:fs'
import { join } from 'node:path'

export const resumeUrl = '/resume.pdf'

export function hasResume() {
  return existsSync(join(process.cwd(), 'public', resumeUrl))
}
