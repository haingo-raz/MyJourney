import { Router } from 'express'
import express from 'express'
import { logger } from '../utils/logger.js'

const SENTRY_HOST = 'o1250639.ingest.us.sentry.io'
const ALLOWED_PROJECT_IDS = new Set(['4512561416634368'])

const router = Router()

router.post(
    '/monitoring',
    express.raw({ type: '*/*', limit: '1mb' }),
    async (req, res) => {
        try {
            const envelope = req.body?.toString('utf8') ?? ''
            const headerLine = envelope.split('\n', 1)[0]
            if (!headerLine) {
                res.status(400).json({ error: 'Empty envelope' })
                return
            }

            const { dsn } = JSON.parse(headerLine)
            const dsnUrl = new URL(dsn)
            const projectId = dsnUrl.pathname.replace(/^\//, '')

            if (
                dsnUrl.hostname !== SENTRY_HOST ||
                !ALLOWED_PROJECT_IDS.has(projectId)
            ) {
                res.status(400).json({ error: 'Invalid DSN' })
                return
            }

            const upstream = await fetch(
                `https://${dsnUrl.hostname}/api/${projectId}/envelope/`,
                {
                    method: 'POST',
                    body: req.body,
                    headers: {
                        'Content-Type': 'application/x-sentry-envelope',
                    },
                }
            )
            res.status(upstream.status).end()
        } catch (err) {
            logger.error(`${req.method} ${req.originalUrl} failed:`, err)
            res.status(500).json({ error: 'Tunnel error' })
        }
    }
)

export default router
