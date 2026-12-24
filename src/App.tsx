import { useEffect, useRef, useState } from 'react'
import { portfolioContent, type Language } from './data/portfolioContent'
import { initialShaderControls, type ShaderControls } from './data/shaderControls'
import { SceneCanvasLoader } from './components/canvas/SceneCanvasLoader'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Navbar } from './components/layout/Navbar'
import { AboutCapabilities } from './components/sections/AboutCapabilities'
import { ContactFooter } from './components/sections/ContactFooter'
import { EngineeringLabSection } from './components/sections/EngineeringLabSection'
import { FlagshipCaseSection } from './components/sections/FlagshipCaseSection'
import { HeroSection } from './components/sections/HeroSection'
import './App.css'

const LANGUAGE_STORAGE_KEY = 'portfolio-language'

function getInitialLanguage(): Language {
  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  return savedLanguage === 'UA' ? 'UA' : 'EN'
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const [shaderControls, setShaderControls] = useState(initialShaderControls)
  const heroTargetRef = useRef<HTMLDivElement>(null)
  const casePreviewRef = useRef<HTMLDivElement>(null)
  const content = portfolioContent[language]
  const updateShaderControls = (changes: Partial<ShaderControls>) => {
    setShaderControls((current) => ({ ...current, ...changes }))
  }

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    document.documentElement.lang = language === 'UA' ? 'uk' : 'en'
    document.title = content.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description)
  }, [content, language])

  return (
    <SmoothScroll>
      <div className="site-shell">
        <Navbar
          name={content.name}
          content={content.navigation}
          language={language}
          onLanguageChange={setLanguage}
        />
        <main id="main-content">
          <HeroSection name={content.name} content={content.hero} canvasTargetRef={heroTargetRef} />
          <AboutCapabilities content={content.about} />
          <FlagshipCaseSection content={content.caseStudy} canvasTargetRef={casePreviewRef} />
          <EngineeringLabSection
            content={content.lab}
            controls={shaderControls}
            onControlsChange={updateShaderControls}
          />
        </main>
        <ContactFooter name={content.name} content={content.contact} />
      </div>
      <SceneCanvasLoader
        heroTargetRef={heroTargetRef}
        casePreviewRef={casePreviewRef}
        controls={shaderControls}
      />
    </SmoothScroll>
  )
}

export default App
