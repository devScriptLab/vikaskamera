const projectsList = [
  {
    id: 1,
    title: 'Nxt Watch',
    category: 'React',
    description: 'Video streaming app with login and light and dark themes.',
    repoName: 'nxtwatch',
  },
  {
    id: 2,
    title: 'Jobby App',
    category: 'React',
    description: 'Job search app with login, routing and responsive pages.',
    repoName: 'jobby-app',
  },
  {
    id: 3,
    title: 'Nxt Trendz',
    category: 'React',
    description:
      'E-commerce app with login, protected routes and product pages.',
    repoName: 'nxttrendz-ecommerce',
  },
  {
    id: 4,
    title: 'Twitter Clone Backend',
    category: 'Full stack',
    description:
      'Express and SQLite API with JWT login, follows, tweets, replies and likes.',
    repoName: 'twitter-clone',
  },
  {
    id: 5,
    title: 'Goodreads API',
    category: 'Full stack',
    description: 'Express and SQLite back end for book data.',
    repoName: 'goodreads',
  },
  {
    id: 6,
    title: 'Space Escape Runner',
    category: 'Games',
    description:
      'React Native arcade game: dodge asteroids and chase a high score.',
    repoName: 'Space-Escape-Runner',
  },
  {
    id: 7,
    title: 'Snake',
    category: 'Games',
    description: 'React Native and Expo snake game with saved high scores.',
    repoName: 'Snake.IO',
  },
  {
    id: 8,
    title: 'Rock Paper Scissors',
    category: 'Games',
    description: 'The classic hand game, built in React.',
    repoName: 'rock-paper-scissors-game',
  },
  {
    id: 9,
    title: 'Emoji Game',
    category: 'Games',
    description: 'A React memory game.',
    repoName: 'emoji-game',
    liveUrl: 'https://em0j1gam3.ccbp.tech/',
  },
  {
    id: 10,
    title: 'Match Game',
    category: 'Games',
    description: 'A React test of speed and pattern memory.',
    repoName: 'Match-Game',
    liveUrl: 'https://mthgame.ccbp.tech/',
  },
  {
    id: 11,
    title: 'Learning path generator',
    category: 'AI',
    description:
      'Streamlit app that builds study plans using the Model Context Protocol.',
    repoName: 'mcp-learning-path',
    liveUrl: 'https://skillpilot.streamlit.app/',
  },
  {
    id: 12,
    title: 'COVID-19 India API',
    category: 'Full stack',
    description: 'Node.js, Express and SQLite REST API secured with JWT.',
    repoName: 'covid-19-indian-portal',
  },
  {
    id: 13,
    title: 'IPL Dashboard',
    category: 'React',
    description: 'Match insights for IPL teams.',
    repoName: 'ipl-dashboard',
    liveUrl: 'https://iplmatchcenter.ccbp.tech',
  },
]
const filtersList = ['All', 'Full stack', 'AI', 'React', 'Games']
const skillsList = [
  'React',
  'Node.js',
  'Express',
  'JavaScript',
  'Python',
  'Java',
  'SQLite',
  'React Native',
]
const logoRows = [
  '10001010001',
  '10001010010',
  '10001010100',
  '10001011000',
  '01010010100',
  '01010010010',
  '00100010001',
]
const githubUrl = 'https://github.com/vikaskamera'
const initialProjectsCount = 4

let activeFilter = 'All'
let isShowingAll = false

const logoElement = document.getElementById('logo')
const filtersElement = document.getElementById('filtersList')
const projectsElement = document.getElementById('projectsList')
const toggleButtonElement = document.getElementById('toggleButton')
const progressBarElement = document.getElementById('progressBar')
const isMotionReduced = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches

const getDotDelay = (index, step) =>
  `${((index % 11) + Math.floor(index / 11)) * step}ms`

const renderLogo = () => {
  logoRows
    .join('')
    .split('')
    .forEach((eachDot, index) => {
      const dotElement = document.createElement('span')
      dotElement.classList.add('logo-dot')
      if (eachDot === '1') {
        dotElement.classList.add(index % 11 > 5 ? 'accent-dot' : 'active-dot')
      }
      dotElement.style.setProperty('--delay', getDotDelay(index, 55))
      logoElement.appendChild(dotElement)
    })
}

const onClickLogo = () => {
  if (isMotionReduced) {
    return
  }
  Array.from(logoElement.children).forEach((eachDot, index) => {
    eachDot.style.setProperty('--wave-delay', getDotDelay(index, 45))
  })
  logoElement.classList.remove('wave')
  // Reading the width restarts the animation
  void logoElement.offsetWidth
  logoElement.classList.add('wave')
}

const renderSkills = () => {
  // The list is repeated so the scroll has no gap
  document.getElementById('skillsTrack').innerHTML = [
    ...skillsList,
    ...skillsList,
  ]
    .map(eachSkill => `<li class="skill-item">${eachSkill}</li>`)
    .join('')
}

const getProjectItem = projectDetails => {
  const {title, description, repoName, liveUrl} = projectDetails
  const liveLink = liveUrl
    ? `<a href="${liveUrl}" target="_blank" rel="noopener">Live demo</a>`
    : ''

  return `<li class="project-item">
    <div>
      <h3 class="project-title">${title}</h3>
      <p class="project-description">${description}</p>
    </div>
    <div class="project-links">
      <a href="${githubUrl}/${repoName}" target="_blank" rel="noopener">Code</a>
      ${liveLink}
    </div>
  </li>`
}

const renderProjects = () => {
  const filteredProjects = projectsList.filter(
    eachProject =>
      activeFilter === 'All' || eachProject.category === activeFilter,
  )
  const visibleCount = isShowingAll
    ? filteredProjects.length
    : initialProjectsCount

  projectsElement.innerHTML = filteredProjects
    .slice(0, visibleCount)
    .map(getProjectItem)
    .join('')
  toggleButtonElement.hidden = filteredProjects.length <= initialProjectsCount
  toggleButtonElement.textContent = isShowingAll
    ? 'Show fewer'
    : `Show all ${filteredProjects.length} projects`

  Array.from(filtersElement.querySelectorAll('button')).forEach(eachButton => {
    eachButton.setAttribute(
      'aria-pressed',
      eachButton.textContent === activeFilter,
    )
  })
}

const renderFilters = () => {
  filtersList.forEach(eachFilter => {
    const itemElement = document.createElement('li')
    const buttonElement = document.createElement('button')
    buttonElement.type = 'button'
    buttonElement.className = 'button'
    buttonElement.textContent = eachFilter
    buttonElement.addEventListener('click', () => {
      activeFilter = eachFilter
      renderProjects()
    })
    itemElement.appendChild(buttonElement)
    filtersElement.appendChild(itemElement)
  })
}

const updateProgressBar = () => {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
  progressBarElement.style.transform = `scaleX(${progress})`
}

const revealOnScroll = () => {
  if (!('IntersectionObserver' in window)) {
    return
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(eachEntry => {
      if (eachEntry.isIntersecting) {
        eachEntry.target.classList.add('visible')
        observer.unobserve(eachEntry.target)
      }
    })
  })
  const selector = '.app-container > .section-heading, .app-container > .card'
  document.querySelectorAll(selector).forEach(eachElement => {
    eachElement.classList.add('reveal')
    observer.observe(eachElement)
  })
}

toggleButtonElement.addEventListener('click', () => {
  isShowingAll = !isShowingAll
  renderProjects()
})
logoElement.addEventListener('click', onClickLogo)
window.addEventListener('scroll', updateProgressBar, {passive: true})

renderLogo()
renderSkills()
renderFilters()
renderProjects()
updateProgressBar()
revealOnScroll()
