// Content can be edited outside the code, so only ordinary web addresses become links or images.
export const webUrl = (value) => (/^https?:\/\/[^\s/]/i.test(value ?? '') ? value : '')

export const imageUrl = (value) =>
  /^(https?:\/\/[^\s/]|data:image\/|\/(?!\/))/i.test(value ?? '') ? value : ''

/** "https://www.example.com/me/" -> "example.com/me" */
export const shortUrl = (value) => value.replace(/^https?:\/\/(www\.)?|\/$/gi, '')
