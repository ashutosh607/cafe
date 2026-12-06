export function buildContactEmail(email, form) {
  const subject = `A note for Slowhour from ${form.name.trim()}`
  const body = `${form.message.trim()}\n\nFrom: ${form.name.trim()}\nReply to: ${form.email.trim()}`
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
