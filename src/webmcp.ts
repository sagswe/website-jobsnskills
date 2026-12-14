import { COURSES, type Course } from './components/Courses'

type JsonSchema = Record<string, unknown>

interface WebMCPTool {
  name: string
  title?: string
  description: string
  inputSchema: JsonSchema
  annotations?: {
    readOnlyHint?: boolean
    untrustedContentHint?: boolean
    consequentialHint?: boolean
  }
  execute: (input: Record<string, unknown>) => unknown | Promise<unknown>
}

interface ModelContext {
  registerTool: (
    tool: WebMCPTool,
    options?: { signal?: AbortSignal },
  ) => Promise<void>
}

type AgentCourse = {
  id: string
  title: string
  description: string
  durationHours: string | null
  level: string
  badges: string[]
  modules: { number: number; title: string; topics: string[] }[]
  tracks: { label: string; startsAtModule: number }[]
}

function getModelContext(): ModelContext | undefined {
  // The standards-track API lives on Document. The navigator fallback keeps
  // compatibility with browsers implementing the earlier WebMCP draft.
  const documentContext = (document as Document & { modelContext?: ModelContext }).modelContext
  const navigatorContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext
  return documentContext ?? navigatorContext
}

function toAgentCourse(course: Course): AgentCourse {
  return {
    id: course.id,
    title: course.title,
    description: course.desc,
    durationHours: course.duration ?? null,
    level: course.badges[0]?.label ?? '',
    badges: course.badges.map(({ label }) => label),
    modules: course.modules.map((module, index) => ({
      number: index + 1,
      title: module.title,
      topics: module.topics.split(' · '),
    })),
    tracks: (course.tracks ?? []).map((track) => ({
      label: track.label,
      startsAtModule: track.moduleIdx + 1,
    })),
  }
}

const catalog = COURSES.map(toAgentCourse)

function json(value: unknown): string {
  return JSON.stringify(value, null, 2)
}

const readOnlyAnnotations = {
  readOnlyHint: true,
  untrustedContentHint: false,
  consequentialHint: false,
} as const

const tools: WebMCPTool[] = [
  {
    name: 'list_courses',
    title: 'List courses',
    description:
      'List every Jobs n Skills course with its ID, title, description, level, duration, badges, and module count. Use get_course for the full curriculum.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    annotations: readOnlyAnnotations,
    execute: () => json({
      total: catalog.length,
      courses: catalog.map(({ modules, tracks, ...course }) => ({
        ...course,
        moduleCount: modules.length,
        trackCount: tracks.length,
      })),
    }),
  },
  {
    name: 'search_courses',
    title: 'Search courses',
    description:
      'Search the Jobs n Skills course catalog by a topic, technology, course title, level, badge, or curriculum keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search phrase, for example "Splunk", "beginner", "MLOps", or "data pipelines".',
          minLength: 1,
          maxLength: 100,
        },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: readOnlyAnnotations,
    execute: ({ query }) => {
      if (typeof query !== 'string' || !query.trim()) {
        throw new TypeError('query must be a non-empty string')
      }

      const terms = query.toLocaleLowerCase().trim().split(/\s+/)
      const matches = catalog.filter((course) => {
        const searchable = json(course).toLocaleLowerCase()
        return terms.every((term) => searchable.includes(term))
      })

      return json({
        query: query.trim(),
        total: matches.length,
        courses: matches.map(({ modules, tracks, ...course }) => ({
          ...course,
          matchedModules: modules
            .filter((module) => terms.some((term) => json(module).toLocaleLowerCase().includes(term)))
            .map(({ number, title }) => ({ number, title })),
          tracks,
        })),
      })
    },
  },
  {
    name: 'get_course',
    title: 'Get course curriculum',
    description:
      'Get complete details and the full module-by-module curriculum for one Jobs n Skills course using the ID returned by list_courses or search_courses.',
    inputSchema: {
      type: 'object',
      properties: {
        courseId: {
          type: 'string',
          description: 'Course ID.',
          enum: catalog.map(({ id }) => id),
        },
      },
      required: ['courseId'],
      additionalProperties: false,
    },
    annotations: readOnlyAnnotations,
    execute: ({ courseId }) => {
      if (typeof courseId !== 'string') {
        throw new TypeError('courseId must be a string')
      }

      const course = catalog.find(({ id }) => id === courseId)
      if (!course) {
        throw new RangeError(`Unknown courseId: ${courseId}`)
      }
      return json(course)
    },
  },
]

export function registerWebMCPTools(): () => void {
  const modelContext = getModelContext()
  if (!modelContext) return () => undefined

  const controller = new AbortController()
  for (const tool of tools) {
    void modelContext.registerTool(tool, { signal: controller.signal }).catch((error: unknown) => {
      // Registration failures should not affect the website for human visitors.
      console.warn(`[WebMCP] Could not register ${tool.name}`, error)
    })
  }

  return () => controller.abort()
}
