document.addEventListener('DOMContentLoaded', () => {
  initWheel()
  initChakras()
  initTeaCeremony()
})

function initWheel() {
  const sectors = [
    'дружба',
    'надежда',
    'ретрит',
    'добро',
    'медитация',
    'блаженство',
    'прощение',
    'мир',
    'духовность',
    'просветление',
    'резонанс',
    'понимание',
    'умиротворение',
    'любовь',
    'спокойствие',
    'принятие'
  ]

  const wheelDisc = document.querySelector('#wheel-disc')
  const wheelRays = document.querySelector('#wheel-rays')
  const spinButton = document.querySelector('#wheel-spin-button')
  const resultText = document.querySelector('#prediction-result-text')
  const resultButton = document.querySelector('#prediction-result-button')

  if (!wheelDisc || !wheelRays || !spinButton || !resultText || !resultButton) {
    return
  }

  const state = {
    currentAngle: 0,
    isSpinning: false,
    selectedIndex: null
  }

  renderWheelGeometry(wheelRays, sectors)
  window.addEventListener('resize', () => renderWheelGeometry(wheelRays, sectors))

  spinButton.addEventListener('click', () => {
    if (state.isSpinning) {
      return
    }

    state.isSpinning = true
    const sectorIndex = getRandomInt(0, sectors.length - 1)
    const sectorAngle = (Math.PI * 2) / sectors.length
    const fullTurns = getRandomInt(4, 7)
    const normalizedCurrent = normalizeAngle(state.currentAngle)
    const targetCenterAngle = sectorIndex * sectorAngle
    const delta = normalizeAngle(-targetCenterAngle - normalizedCurrent)
    const targetAngle = state.currentAngle + fullTurns * Math.PI * 2 + delta
    const duration = 3600 + fullTurns * 180

    animateSpin(
      state.currentAngle,
      targetAngle,
      duration,
      (angle) => {
        state.currentAngle = angle
        wheelDisc.style.transform = `rotate(${angle}rad)`
      },
      () => {
        state.currentAngle = targetAngle
        state.selectedIndex = sectorIndex
        wheelDisc.style.transform = `rotate(${targetAngle}rad)`
        resultText.textContent = sectors[sectorIndex]
        updateSelectedLabel(wheelRays, sectorIndex)
        state.isSpinning = false
        resultButton.classList.remove('is-highlighted')
        void resultButton.offsetWidth
        resultButton.classList.add('is-highlighted')
      }
    )
  })
}

function renderWheelGeometry(container, sectors) {
  container.innerHTML = ''
  const angleStep = 360 / sectors.length

  sectors.forEach((label, index) => {
    const item = document.createElement('div')
    item.className = 'wheel-item'
    item.dataset.index = String(index)
    item.style.transform = `translate(-50%, -50%) rotate(${index * angleStep}deg)`

    const ray = document.createElement('span')
    ray.className = 'wheel-item__ray'

    const text = document.createElement('span')
    text.className = 'wheel-label-text'
    text.textContent = label

    item.appendChild(ray)
    item.appendChild(text)
    container.appendChild(item)

    const textWidth = text.getBoundingClientRect().width
    const radius = container.getBoundingClientRect().width / 2
    const rayLength = Math.min(radius * 0.78, Math.max(radius * 0.42, textWidth + radius * 0.15))

    ray.style.width = `${rayLength}px`
    text.style.left = `${rayLength + 10}px`
  })
}

function updateSelectedLabel(container, selectedIndex) {
  container.querySelectorAll('.wheel-item').forEach((item) => {
    item.classList.toggle('is-selected', Number(item.dataset.index) === selectedIndex)
  })
}

function animateSpin(fromAngle, toAngle, duration, onUpdate, onComplete) {
  const startTime = performance.now()

  function step(timestamp) {
    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = easeOutCubic(progress)
    const angle = fromAngle + (toAngle - fromAngle) * eased
    onUpdate(angle)

    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      onComplete()
    }
  }

  requestAnimationFrame(step)
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

function normalizeAngle(angle) {
  const fullTurn = Math.PI * 2
  return ((angle % fullTurn) + fullTurn) % fullTurn
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function initChakras() {
  const buttons = document.querySelectorAll('.chakra-button')
  const completeMessage = document.querySelector('#chakras-complete-message')
  const visual = document.querySelector('.chakras-visual')

  if (!buttons.length || !completeMessage || !visual) {
    return
  }

  const state = {
    activated: new Set(),
    allChakras: ['sahasrara', 'ajna', 'vishuddha', 'anahata', 'manipura', 'svadhisthana', 'muladhara']
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const chakraName = button.dataset.chakra
      if (!chakraName || state.activated.has(chakraName)) {
        return
      }

      activateChakra(chakraName, button, state)

      if (state.activated.size === state.allChakras.length) {
        completeMessage.hidden = false
        visual.classList.add('is-complete')
      }
    })
  })

  state.allChakras
    .filter((chakraName) => !document.querySelector(`[data-chakra="${chakraName}"]`))
    .forEach((chakraName) => {
      const aura = document.querySelector(`[data-aura="${chakraName}"]`)
      if (aura) {
        aura.classList.add('is-visible')
        state.activated.add(chakraName)
      }
    })
}

function activateChakra(chakraName, button, state) {
  const aura = document.querySelector(`[data-aura="${chakraName}"]`)
  state.activated.add(chakraName)
  button.classList.add('is-active')
  button.disabled = true
  if (aura) {
    aura.classList.add('is-visible')
  }
}

function initTeaCeremony() {
  const teaSection = document.querySelector('.tea')
  const status = document.querySelector('#tea-status')
  const buttons = {
    heat: document.querySelector('#tea-action-heat'),
    transfer: document.querySelector('#tea-action-transfer'),
    brew: document.querySelector('#tea-action-brew'),
    pour: document.querySelector('#tea-action-pour')
  }

  if (!teaSection || !status || Object.values(buttons).some((item) => !item)) {
    return
  }

  const states = {
    idle: { current: 'heat', className: '', statusText: 'Начни с нагрева воды' },
    water_heated: { current: 'transfer', className: 'is-water-heated', statusText: 'Вода готова, переливай чай в гайвань' },
    tea_transferred: { current: 'brew', className: 'is-tea-transferred', statusText: 'Теперь завари чай' },
    tea_brewed: { current: 'pour', className: 'is-tea-brewed', statusText: 'Осталось разлить чай по пиалам' },
    complete: { current: null, className: 'is-complete', statusText: 'Церемония завершена' }
  }

  let currentState = 'idle'
  updateTeaUI(currentState)

  buttons.heat.addEventListener('click', () => {
    if (currentState !== 'idle') return
    currentState = 'water_heated'
    updateTeaUI(currentState)
  })

  buttons.transfer.addEventListener('click', () => {
    if (currentState !== 'water_heated') return
    currentState = 'tea_transferred'
    updateTeaUI(currentState)
  })

  buttons.brew.addEventListener('click', () => {
    if (currentState !== 'tea_transferred') return
    currentState = 'tea_brewed'
    updateTeaUI(currentState)
  })

  buttons.pour.addEventListener('click', () => {
    if (currentState !== 'tea_brewed') return
    currentState = 'complete'
    updateTeaUI(currentState)
  })

  function updateTeaUI(nextState) {
    const descriptor = states[nextState]
    teaSection.classList.remove('is-water-heated', 'is-tea-transferred', 'is-tea-brewed', 'is-complete')
    if (descriptor.className) {
      teaSection.classList.add(descriptor.className)
    }
    status.textContent = descriptor.statusText

    Object.entries(buttons).forEach(([name, button]) => {
      const isCurrent = descriptor.current === name
      button.disabled = !isCurrent
      button.classList.toggle('is-current', isCurrent)
    })
  }
}
