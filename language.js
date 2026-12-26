(() => {
  const codes = ['zh-Hans', 'zh-Hant', 'en', 'ja', 'ko']
  const url = new URL(location.href)
  function supported(tag) {
    if (/^zh(-|$)/i.test(tag)) return /-(Hant|TW|MO|HK)(-|$)/i.test(tag) && !/-Hans/i.test(tag) ? 'zh-Hant' : 'zh-Hans'
    return codes.find(c => tag.split('-')[0].toLowerCase() === c)
  }
  const requested = url.searchParams.get('lang')
  const language = codes.includes(requested) ? requested :
     (navigator.languages || [navigator.language]).map(supported).find(Boolean) || 'en'
  document.documentElement.lang = language
  window.addEventListener('DOMContentLoaded', () => {
    const area = document.querySelector('article[lang="'+language+'"]')
    document.title = area.querySelector('h1').textContent + ' · ' + area.querySelector('footer span').textContent
    const select = area.querySelector('select')
    select.value = language
    select.addEventListener('change', () => {
      url.search = ''
      url.hash = ''
      url.searchParams.set('lang', select.value)
      location.assign(url.href)
    })
  })
})()
