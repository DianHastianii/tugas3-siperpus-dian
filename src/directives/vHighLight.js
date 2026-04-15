export const vHighlight = {
  mounted(el, binding) {
    highlight(el, binding.value)
  },
  updated(el, binding) {
    highlight(el, binding.value)
  }
}

function highlight(el, query) {
  const text = el.textContent

  if (!query) {
    el.innerHTML = text
    return
  }

  const regex = new RegExp(`(${query})`, 'gi')
  el.innerHTML = text.replace(regex, '<mark>$1</mark>')
}