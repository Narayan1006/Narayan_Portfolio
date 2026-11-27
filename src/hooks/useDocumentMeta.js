import { useEffect } from 'react'
import { SITE_URL, ROUTE_META } from '../config/siteConfig'

export default function useDocumentMeta(routeKey) {
  useEffect(() => {
    const meta = ROUTE_META[routeKey] || ROUTE_META.gateway
    const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '' : meta.path}`

    document.title = meta.title

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute(attr, value)
    }

    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:url"]', 'content', canonicalUrl)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    setMeta('link[rel="canonical"]', 'href', canonicalUrl)
  }, [routeKey])
}
