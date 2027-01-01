// @vitest-environment node
import { describe, expect, it } from 'vitest'
import type { ArchiveEntry } from '../archive/guard'
import type { AnalyzerRule } from '../rules/types'
import { analyzeFile } from './engine'
import { buildCoverage } from './coverage'

const entry: ArchiveEntry = {
  name: 'src/example.js',
  text: 'const answer = 42\n',
  language: 'javascript',
  languageSource: 'extension',
  encoding: 'utf-8',
  bytes: 19,
}

const rule: AnalyzerRule = {
  id: 'fixture/never-reached',
  title: 'fixture',
  tier: 'pattern',
  severity: 'Low',
  languages: ['javascript'],
  description: 'fixture',
  check: () => [],
}

describe('partial per-file coverage', () => {
  it('does not present a budget-truncated file as complete analysis', () => {
    const analysis = analyzeFile(entry, { rules: [rule], limits: { perFileBudgetMs: 0, maxFindingsPerFile: 10 } })
    expect(analysis?.stoppedEarly).toBe(true)
    const [coverage] = buildCoverage([entry], [], analysis ? [analysis] : [])
    expect(coverage.complete).toBe(false)
  })
})
