// sanity.config.js
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { codeInput } from '@sanity/code-input'
import { visionTool } from '@sanity/vision'
import schemas from './schemas/schema'

export default defineConfig([
  {
    name: 'Production',
    title: 'l2oy-cms - Prod',
    basePath: '/production',
    projectId: 't7m67vu1',
    dataset: 'production',
    plugins: [structureTool(), codeInput()],
    schema: {
      types: schemas,
    },
  },
  {
    name: 'Development',
    title: 'l2oy-cms - Stage',
    basePath: '/stage',
    projectId: 't7m67vu1',
    dataset: 'stage',
    plugins: [
      structureTool(),
      codeInput(),
      visionTool({ defaultApiVersion: '2022-10-21' }),
    ],
    schema: {
      types: schemas,
    },
  },
])
