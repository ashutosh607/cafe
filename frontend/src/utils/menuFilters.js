const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

export function filterMenu(categories, selected = 'all', query = '') {
  const category = categories.some(item => item.id === selected) ? selected : 'all'
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  return categories
    .filter(item => category === 'all' || item.id === category)
    .map(item => ({ ...item, items: item.items.filter(dish => {
      const text = normalize(`${dish.name} ${dish.description} ${item.label}`)
      return terms.every(term => text.includes(term))
    }) }))
    .filter(item => item.items.length > 0)
}
