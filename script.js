function convertHTML(str) {
  let result = ''
  let charEntity

  for (let i = 0; i < str.length; i++) {
    charEntity = str[i]

    if (charEntity === '&') {
      result += '&amp;'
    } else if (charEntity === '<') {
      result += '&lt;'
    } else if (charEntity === '>') {
      result += '&gt;'
    } else if (charEntity === '"') {
      result += '&quot;'
    } else if (charEntity === "'") {
      result += '&apos;'
    } else {
      // kung dili special char, ibutang lang balik
      result += charEntity
    }
  }

  return result
}

console.log(convertHTML('Dolce & Gabbana'))
console.log(convertHTML('Hamburgers < Pizza < Tacos'))
console.log(convertHTML('Sixty > twelve'))
console.log(convertHTML('Stuff in "quotation marks"'))
