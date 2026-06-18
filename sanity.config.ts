import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './src/sanity/schemaTypes'

export default defineConfig({
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'dummyProjectId',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  title: 'My Next Sanity Studio',
  schema: {
    types: schemaTypes,
  },
  plugins: [
    structureTool(),
  ],
})
