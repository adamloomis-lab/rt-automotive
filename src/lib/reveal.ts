// Adds .in to [data-in] blocks as they arrive. Without JavaScript everything is already visible.
export function watchReveals() {
  const io = new IntersectionObserver((list) => {
    for (const x of list) if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) }
  }, { rootMargin: '0px 0px -18% 0px' })
  for (const el of document.querySelectorAll('[data-in]:not(.in)')) io.observe(el)
  return () => io.disconnect()
}
