export const stopSpacing = 530

// The linear rise exceeds the two curves' combined slope everywhere.
export function roadElevation(x: number) {
  return -0.38 * x - 10 * Math.sin(x / 155) - 3 * Math.sin(x / 67)
}

export function lineHeightAt(progress: number) {
  return 24 - 16 * progress - 0.8 * Math.sin(progress * Math.PI * 4)
}

export function createCareerRoute(svg: SVGSVGElement, count: number) {
  const stage = svg.closest('.timeline-stage')
  const rail = stage?.querySelector<HTMLElement>('.journey-line')
  const camera = svg.querySelector('.scene-camera')
  const world = svg.querySelector('.road-world')
  const car = svg.querySelector('.rally-car')
  const wheels = svg.querySelectorAll('.rally-wheel')
  const far = svg.querySelector('.ridge-distant')
  const near = svg.querySelector('.ridge-near')
  const signs = Array.from(svg.querySelectorAll<SVGGElement>('.road-sign'), (group) => ({
    group,
    face: group.querySelector('.sign-face'),
    label: group.querySelector('.sign-label'),
    halfWidth: Number(group.querySelector('rect')?.getAttribute('width')) / 2,
    top: Number(group.querySelector('rect')?.getAttribute('y')),
  }))
  let progress = 0
  let width = 1000
  let height = 320
  let faceScale = 1
  let destination = 0
  let animation = 0
  let lastTime = 0

  function draw() {
    const position = progress * Math.max(0, count - 1)
    const distance = position * stopSpacing
    const fraction = position % 1
    const lead = Math.min(18, width * 0.025) * Math.sin(fraction * 2 * Math.PI)
    const offset = width * (0.42 + progress * 0.07) + lead - distance
    const elevation = roadElevation(distance)
    const angle = Math.atan2(roadElevation(distance + 33) - roadElevation(distance - 32), 65)
    rail?.style.setProperty('--journey-position', `${progress * 100}%`)
    rail?.style.setProperty('--journey-height', `${lineHeightAt(progress)}px`)
    world?.setAttribute('transform', `translate(${offset} ${-elevation - progress * height * 0.19})`)
    far?.setAttribute('transform', `translate(${offset * 0.07} ${progress * 18})`)
    near?.setAttribute('transform', `translate(${offset * 0.2} ${progress * 27})`)
    car?.setAttribute(
      'transform',
      `translate(${distance} ${elevation - 1}) rotate(${(angle * 180) / Math.PI})`,
    )
    const index = Math.round(position)
    signs.forEach(({ group, label, halfWidth, top }, i) => {
      const state = i === index ? 'current' : i === index + 1 ? 'next' : 'other'
      if (group.dataset.state !== state) group.dataset.state = state
      const x = offset + i * stopSpacing + 65
      const margin = (halfWidth + 3) * faceScale
      const center = Math.abs(index - i) <= 1 ? Math.max(margin, Math.min(width - margin, x)) : x
      const signBase = height * (0.71 - progress * 0.19) + roadElevation(i * stopSpacing + 65) - elevation - 8
      const lift = i === index ? -16 : 0
      const labelY =
        Math.abs(index - i) <= 1 ? Math.max(lift, -top + (0.055 * height - signBase) / faceScale) : lift
      label?.setAttribute('transform', `translate(${(center - x) / faceScale} ${labelY})`)
    })
    wheels.forEach((wheel) => wheel.setAttribute('transform', `rotate(${(distance * 180) / (10 * Math.PI)})`))
  }

  function resizeScene() {
    const bounds = svg.getBoundingClientRect()
    if (!bounds.height || !bounds.width) return
    // Fit both neighboring stops horizontally and leave room above the uphill sign.
    const scale = Math.min(bounds.width / (stopSpacing * 3.25), (bounds.height - 24) / 650)
    if (scale <= 0) return
    height = bounds.height / scale
    const carWidth = Math.max(50, Math.min(142, bounds.width * 0.082, bounds.height * 0.46))
    svg.querySelector('.car-body')?.setAttribute('transform', `scale(${carWidth / (116 * scale)})`)
    const labelScale = Math.min(1.38, Math.max(0.92, bounds.width / 1300), bounds.height / 99)
    faceScale = labelScale / scale
    signs.forEach(({ face }) => face?.setAttribute('transform', `scale(${faceScale})`))
    width = bounds.width / scale
    svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`)
    camera?.setAttribute('transform', `translate(0 ${bounds.height * 0.71}) scale(${scale})`)
    draw()
  }

  function step(time: number) {
    const elapsed = Math.min(50, time - lastTime)
    lastTime = time
    const remaining = destination - progress
    const next =
      Math.abs(remaining) * (count - 1) < 0.001
        ? destination
        : progress + remaining * (1 - Math.exp(-elapsed / 68))
    progress = next
    draw()
    animation = progress === destination ? 0 : requestAnimationFrame(step)
  }

  const resize = new ResizeObserver(resizeScene)
  resize.observe(svg)
  resizeScene()
  return {
    seek(value: number, instant: boolean) {
      destination = value
      if (instant) {
        cancelAnimationFrame(animation)
        animation = 0
        progress = value
        draw()
      } else if (!animation && value !== progress) {
        lastTime = performance.now()
        animation = requestAnimationFrame(step)
      }
    },
    destroy() {
      resize.disconnect()
      cancelAnimationFrame(animation)
    },
  }
}
