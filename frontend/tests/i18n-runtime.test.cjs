const test = require('node:test')
const assert = require('node:assert/strict')
const { serverSideTranslations } = require('next-i18next/serverSideTranslations')
const { createInstance } = require('i18next')
const config = require('../next-i18next.config.js')

test('server translations support language switching and CV expiry dates', async () => {
  const { _nextI18Next } = await serverSideTranslations('sv', ['common'], config, ['en'])
  const i18n = createInstance()
  await i18n.init({
    lng: _nextI18Next.initialLocale,
    resources: _nextI18Next.initialI18nStore,
    defaultNS: config.defaultNS,
    fallbackLng: false,
  })

  for (const locale of ['sv', 'en', 'sv']) {
    await i18n.changeLanguage(locale)
    const messages = require(`../public/locales/${locale}/common.json`)
    assert.equal(i18n.t('consent.title'), messages.consent.title)
    const date = '2026-12-16'
    assert.equal(i18n.t('home.cvExpires', { date }), messages.home.cvExpires.replace('{{date}}', date))
  }
})
