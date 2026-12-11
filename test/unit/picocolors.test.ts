describe('picocolors', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it.each([
    ['0', undefined, false],
    ['1', undefined, true],
    ['1', '1', false],
    [undefined, undefined, false],
  ] as const)(
    'honors FORCE_COLOR=%s and NO_COLOR=%s',
    (forceColor, noColor, expected) => {
      const env: NodeJS.ProcessEnv = { ...process.env, CI: '1' }
      delete env.FORCE_COLOR
      delete env.NO_COLOR
      if (forceColor !== undefined) env.FORCE_COLOR = forceColor
      if (noColor !== undefined) env.NO_COLOR = noColor
      jest.replaceProperty(process, 'env', env)

      jest.isolateModules(() => {
        const { isColorSupported } = require('next/dist/lib/picocolors')
        expect(isColorSupported).toBe(expected)
      })
    }
  )
})
