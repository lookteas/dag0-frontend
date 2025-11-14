'use client'

import React, { useMemo } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import ReactFlow, { Background, Controls, Node, Edge } from 'reactflow'
import 'reactflow/dist/style.css'

const nodeData = [
  { id: 'dag0', label: 'DAG-0\nBridge Prep', color: '#38bdf8' },
  { id: 'dag1', label: 'DAG-1\nSolidity', dependsOn: ['dag0'] },
  { id: 'dag2', label: 'DAG-2\nRemix', dependsOn: ['dag1'] },
  { id: 'dag3', label: 'DAG-3\nFoundry', dependsOn: ['dag2'] },
  { id: 'dag4', label: 'DAG-4\nMiniProgram', dependsOn: ['dag3'] }
]

const initialNodes: Node[] = [
  {
    id: 'dag0',
    type: 'default',
    position: { x: 250, y: 0 },
    data: { label: 'DAG-0\nBridge Prep' },
    style: { 
      background: '#38bdf8', 
      color: '#0f172a', 
      border: '2px solid #38bdf8',
      borderRadius: '12px',
      fontWeight: 'bold',
      fontSize: '14px'
    }
  },
  {
    id: 'dag1',
    type: 'default',
    position: { x: 100, y: 120 },
    data: { label: 'DAG-1\nSolidity' },
    style: { 
      background: '#1e293b', 
      color: '#38bdf8', 
      border: '2px solid #38bdf8',
      borderRadius: '12px',
      fontWeight: 'bold',
      fontSize: '14px'
    }
  },
  {
    id: 'dag2',
    type: 'default',
    position: { x: 400, y: 120 },
    data: { label: 'DAG-2\nRemix' },
    style: { 
      background: '#1e293b', 
      color: '#38bdf8', 
      border: '2px solid #38bdf8',
      borderRadius: '12px',
      fontWeight: 'bold',
      fontSize: '14px'
    }
  },
  {
    id: 'dag3',
    type: 'default',
    position: { x: 100, y: 240 },
    data: { label: 'DAG-3\nFoundry' },
    style: { 
      background: '#1e293b', 
      color: '#38bdf8', 
      border: '2px solid #38bdf8',
      borderRadius: '12px',
      fontWeight: 'bold',
      fontSize: '14px'
    }
  },
  {
    id: 'dag4',
    type: 'default',
    position: { x: 250, y: 360 },
    data: { label: 'DAG-4\nMiniProgram' },
    style: { 
      background: '#1e293b', 
      color: '#10b981', 
      border: '2px solid #10b981',
      borderRadius: '12px',
      fontWeight: 'bold',
      fontSize: '14px'
    }
  }
]

const initialEdges: Edge[] = [
  { id: 'e0-1', source: 'dag0', target: 'dag1', animated: true, style: { stroke: '#38bdf8', strokeWidth: 2 } },
  { id: 'e0-2', source: 'dag0', target: 'dag2', animated: true, style: { stroke: '#38bdf8', strokeWidth: 2 } },
  { id: 'e1-3', source: 'dag1', target: 'dag3', animated: true, style: { stroke: '#38bdf8', strokeWidth: 2 } },
  { id: 'e2-3', source: 'dag2', target: 'dag3', animated: true, style: { stroke: '#38bdf8', strokeWidth: 2 } },
  { id: 'e3-4', source: 'dag3', target: 'dag4', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } }
]

export default function CourseDAG() {
  const { t } = useLanguage()
  const nodeTypes = useMemo(() => ({}), [])
  
  return (
    <section id="course-dag" className="py-20 px-6 bg-dag-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('courseDAG.title')}</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">{t('courseDAG.subtitle')}</p>
        </div>

        <div className="h-96 bg-slate-900 rounded-xl border border-gray-800 scroll-animate">
          <ReactFlow
            nodes={initialNodes}
            edges={initialEdges}
            nodeTypes={nodeTypes}
            fitView
            nodesDraggable={false}
            nodesConnectable={false}
            zoomOnDoubleClick={false}
            panOnDrag={true}
            defaultViewport={{ x: 50, y: 50, zoom: 0.8 }}
          >
            <Background color="#1e293b" gap={16} />
            <Controls position="top-right" />
          </ReactFlow>
        </div>

        <div className="mt-8 text-center scroll-animate">
          <p className="text-gray-400">
            {t('courseDAG.start')} <span className="text-dag-blue font-semibold">DAG-0</span> {t('courseDAG.progress')} <span className="text-dag-green font-semibold">DAG-4</span>
          </p>
        </div>
      </div>
    </section>
  )
}