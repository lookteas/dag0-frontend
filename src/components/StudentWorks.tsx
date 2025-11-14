'use client'
import { ExternalLink, Github } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const projects = [
  {
    title: "DeFi Staking Platform",
    description: "A decentralized staking platform built with Solidity and React",
    tags: ["#Solidity", "#React", "#Web3"],
    image: "bg-gradient-to-br from-blue-900 to-purple-900",
    link: "#"
  },
  {
    title: "NFT Marketplace",
    description: "WeChat Mini Program for NFT trading and collection management",
    tags: ["#HBuilder", "#BSC", "#MiniProgram"],
    image: "bg-gradient-to-br from-green-900 to-blue-900",
    link: "#"
  },
  {
    title: "DAO Governance",
    description: "Decentralized autonomous organization with voting mechanisms",
    tags: ["#Foundry", "#Hardhat", "#Governance"],
    image: "bg-gradient-to-br from-purple-900 to-pink-900",
    link: "#"
  },
  {
    title: "Cross-chain Bridge",
    description: "Bridge solution for asset transfer between different blockchains",
    tags: ["#Bridge", "#CrossChain", "#Security"],
    image: "bg-gradient-to-br from-orange-900 to-red-900",
    link: "#"
  },
  {
    title: "DEX Aggregator",
    description: "Decentralized exchange aggregator for optimal trading rates",
    tags: ["#DEX", "#Aggregator", "#Optimization"],
    image: "bg-gradient-to-br from-cyan-900 to-blue-900",
    link: "#"
  },
  {
    title: "Lending Protocol",
    description: "Peer-to-peer lending platform with automated risk assessment",
    tags: ["#DeFi", "#Lending", "#Risk"],
    image: "bg-gradient-to-br from-indigo-900 to-purple-900",
    link: "#"
  }
]

export default function StudentWorks() {
  const { t } = useLanguage()
  return (
    <section id="student-works" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('studentWorks.title')}</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">{t('studentWorks.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card text-center scroll-animate hover:scale-105 transition-transform"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 rounded-lg mb-4 ${project.image} flex items-center justify-center`}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Github className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-white text-sm opacity-80">{t('studentWorks.preview')}</p>
                </div>
              </div>

              {/* Project Info */}
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="bg-dag-blue text-black px-2 py-1 rounded text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                className="inline-flex items-center text-dag-green font-medium hover:text-dag-blue transition-colors"
              >
                {t('studentWorks.viewCode')}
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}