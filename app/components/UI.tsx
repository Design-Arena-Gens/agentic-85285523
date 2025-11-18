'use client'

import { useState, useEffect } from 'react'

interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  planet: string
}

const projects: Project[] = [
  {
    id: 'mercury',
    title: 'Mercury Project',
    description: 'A high-speed data processing system built with cutting-edge technology. Optimized for performance and scalability.',
    tags: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
    planet: 'Mercury'
  },
  {
    id: 'venus',
    title: 'Venus Platform',
    description: 'Beautiful cloud-based collaboration platform with real-time synchronization and AI-powered insights.',
    tags: ['Next.js', 'TypeScript', 'GraphQL', 'PostgreSQL'],
    planet: 'Venus'
  },
  {
    id: 'earth',
    title: 'Earth Analytics',
    description: 'Comprehensive environmental data analytics platform helping organizations make sustainable decisions.',
    tags: ['Python', 'TensorFlow', 'React', 'D3.js'],
    planet: 'Earth'
  },
  {
    id: 'mars',
    title: 'Mars Colony',
    description: 'Revolutionary game engine and world-building tools for immersive virtual experiences.',
    tags: ['Three.js', 'WebGL', 'C++', 'Unity'],
    planet: 'Mars'
  },
  {
    id: 'jupiter',
    title: 'Jupiter Enterprise',
    description: 'Massive-scale enterprise resource planning system serving Fortune 500 companies globally.',
    tags: ['Java', 'Spring', 'Kubernetes', 'Microservices'],
    planet: 'Jupiter'
  },
  {
    id: 'saturn',
    title: 'Saturn Rings',
    description: 'Distributed blockchain network with novel consensus mechanism and smart contract capabilities.',
    tags: ['Rust', 'Blockchain', 'Cryptography', 'P2P'],
    planet: 'Saturn'
  },
  {
    id: 'uranus',
    title: 'Uranus Cloud',
    description: 'Innovative edge computing platform delivering ultra-low latency for IoT applications.',
    tags: ['Go', 'Docker', 'AWS', 'Redis'],
    planet: 'Uranus'
  },
  {
    id: 'neptune',
    title: 'Neptune Deep',
    description: 'Deep learning framework for oceanic data analysis and marine biology research.',
    tags: ['PyTorch', 'CUDA', 'Azure', 'FastAPI'],
    planet: 'Neptune'
  }
]

export default function UI() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [showTitle, setShowTitle] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTitle(false)
    }, 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="ui-overlay">
      {showTitle && (
        <div className="title-container">
          <h1>SOLAR PORTFOLIO</h1>
          <p>EXPLORE THE COSMOS</p>
        </div>
      )}

      <div className="nav-container">
        {projects.map((project) => (
          <button
            key={project.id}
            className={`nav-button ${activeProject?.id === project.id ? 'active' : ''}`}
            onClick={() => setActiveProject(project)}
          >
            {project.planet}
          </button>
        ))}
      </div>

      <div className={`info-panel ${activeProject ? 'visible' : ''}`}>
        {activeProject && (
          <>
            <h2>{activeProject.title}</h2>
            <p>{activeProject.description}</p>
            <div className="tags">
              {activeProject.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="social-links">
        <a href="https://github.com" className="social-link" target="_blank" rel="noopener noreferrer">
          G
        </a>
        <a href="https://linkedin.com" className="social-link" target="_blank" rel="noopener noreferrer">
          L
        </a>
        <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">
          T
        </a>
      </div>
    </div>
  )
}
