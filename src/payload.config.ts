import fs from 'fs'
import path from 'path'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { CloudflareContext, getCloudflareContext } from '@opennextjs/cloudflare'
import { GetPlatformProxyOptions } from 'wrangler'
import { r2Storage } from '@payloadcms/storage-r2'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Campuses } from './collections/Campuses'
import { Students } from './collections/Students'
import { Guardians } from './collections/Guardians'
import { Classes } from './collections/Classes'
import { Sections } from './collections/Sections'
import { Teachers } from './collections/Teachers'
import { isSuperAdmin } from './access/isSuperAdmin'
import type { Config } from './payload-types'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const realpath = (value: string) => (fs.existsSync(value) ? fs.realpathSync(value) : undefined)

const isCLI = process.argv.some((value) => realpath(value).endsWith(path.join('payload', 'bin.js')))
const isProduction = process.env.NODE_ENV === 'production'

const createLog =
  (level: string, fn: typeof console.log) => (objOrMsg: object | string, msg?: string) => {
    if (typeof objOrMsg === 'string') {
      fn(JSON.stringify({ level, msg: objOrMsg }))
    } else {
      fn(JSON.stringify({ level, ...objOrMsg, msg: msg ?? (objOrMsg as { msg?: string }).msg }))
    }
  }

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
} as any // Use PayloadLogger type when it's exported

const cloudflare =
  isCLI || !isProduction
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true })

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta:{
      titleSuffix: " - Campusly",
      title: "Campusly",
      description: "School Management System"
    },
  },
  auth: {
    passwordHashIterations: 100000
  },
  collections: [Users, Media, Campuses, Students, Guardians, Classes, Sections, Teachers],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({
    binding: cloudflare.env.D1,
  }),
  logger: isProduction ? cloudflareLogger : undefined,
  storage: [
    r2Storage({
      bucket: cloudflare.env.R2,
      collections: { media: true },
    }),
  ],
  plugins: [
    // Campus = tenant. See https://payloadcms.com/docs/beta/plugins/multi-tenant
    multiTenantPlugin({
      tenantsSlug: 'campuses',
      tenantField: {
        name: 'campus',
      },
      tenantsArrayField: {
        includeDefaultField: true,
        arrayFieldName: 'campuses',
        arrayTenantFieldName: 'campus',
      },
      collections: {
        media: {},
        students: {},
        guardians: {},
        classes: {},
        sections: {},
        teachers: {},
      },
      userHasAccessToAllTenants: (user) => isSuperAdmin(user),
      i18n: {
        translations: {
          en: {
            'nav-tenantSelector-label': 'Campuses',
            'field-assignedTenant-label': 'Assigned Campus',
            'assign-tenant-button-label': 'Assign Campus',
          },
        },
      },
    }),
  ],
})

// Adapted from https://github.com/opennextjs/opennextjs-cloudflare/blob/d00b3a13e42e65aad76fba41774815726422cc39/packages/cloudflare/src/api/cloudflare-context.ts#L328C36-L328C46
function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`).then(
    ({ getPlatformProxy }) =>
      getPlatformProxy({
        environment: process.env.CLOUDFLARE_ENV,
        // Lets CI point Payload CLI commands (e.g. `payload migrate`) at the
        // preview resources via wrangler.preview.jsonc
        configPath: process.env.PAYLOAD_WRANGLER_CONFIG || undefined,
        remoteBindings: isProduction,
      } satisfies GetPlatformProxyOptions),
  )
}
