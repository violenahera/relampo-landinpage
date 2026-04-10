import Footer from './components/Footer'
import FutureVisionSection from './components/FutureVisionSection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import WorkflowAndEditorSection from './components/WorkflowAndEditorSection'
import { landingData, landingSections } from './data/landingData'

const sectionRegistry = {
  hero: <HeroSection data={landingData.hero} />,
  futureVision: <FutureVisionSection data={landingData.futureVision} />,
  workflowAndEditor: (
    <WorkflowAndEditorSection
      workflow={landingData.workflow}
      editorReady={landingData.editorReady}
    />
  ),
}

function App() {
  return (
    <div className="min-h-screen bg-[#070709] text-white">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(circle_at_top,#7a5b14_0%,rgba(122,91,20,0.24)_18%,rgba(7,7,9,0)_55%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(255,201,40,0.22),transparent_24%),radial-gradient(circle_at_24%_16%,rgba(255,201,40,0.12),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_18%)]" />
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-5 sm:px-6 lg:px-8">
          <Navbar data={landingData.navbar} />

          <main className="relative flex-1 pt-12 sm:pt-16">
            {landingSections.map((section) => (
              <div key={section.id}>{sectionRegistry[section.type]}</div>
            ))}
          </main>

          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
