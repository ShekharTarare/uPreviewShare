/**
 * Umbraco 19 authenticates the backoffice with an httpOnly cookie. Client-side
 * tokens are no longer exposed, so requests are sent with the browser's cookie
 * (credentials: 'include') and no Authorization header.
 */
export class AuthenticationHelper {
  constructor(host) {
    this.host = host
  }

  // Kept so existing callers (`await authHelper.initialize()`) keep working.
  async initialize() {}

  async makeAuthenticatedRequest(url, options = {}) {
    const headers = { ...options.headers }
    // Let the browser set the multipart boundary for FormData bodies.
    const hasContentType = Object.keys(headers).some(
      (name) => name.toLowerCase() === 'content-type',
    )
    if (!(options.body instanceof FormData) && !hasContentType) {
      headers['Content-Type'] = 'application/json'
    }
    return fetch(url, { ...options, headers, credentials: 'include' })
  }

  destroy() {
    this.host = null
  }
}
