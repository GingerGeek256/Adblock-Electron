import { inspect } from 'node:util'

const Log = {

    /**
     * Prints a titled, bordered block to the console using `node:util` inspect.
     * No-ops if `withConsole` is false.
     * After a `JS` injection entry, flushes any queued network-blocked requests.
     * 
     * @param {string} title - Header label, e.g. `'COSMETIC INJECTION'`
     * @param {object} log   - Payload printed via `util.inspect`
     * @returns {void}
     */
    _log(title, log) {
        if (!this.withConsole) return
        const dr = '─'.repeat(72)
        console.log(
            `\n${dr}\n  ${title}\n${dr}\n` +
            inspect(log, {
                colors: true,
                depth: null,
                compact: 3,
                breakLength: 100
            }) +
            `\n${dr}\n`
        )
        if (log.type === 'JS') this._flushNetworkBlocked()
    },

    /**
     * Logs a cosmetic or scriptlet injection event for a frame.
     * If the capability block for `sessionId` has not yet been logged, the entry
     * is queued and flushed by `_sessionLog` once capability is confirmed.
     *
     * Output titles: `'COSMETIC INJECTION'` (CSS) or `'SCRIPTLET INJECTION'` (JS)
     *
     * @param {'CSS' | 'JS'} type
     * @param {string} frameId
     * @param {string} sessionId
     * @returns {void}
     */
    log(type, frameId, sessionId) {
        const INJECT = type === 'JS'
            ? 'SCRIPTLET INJECTION'
            : 'COSMETIC INJECTION'
        const entry = { type, frameId, sessionId, url: this.allFramesSessionIdEuwArElMap.get(sessionId).href, frame: sessionId === 'main' ? 'main_frame' : 'sub_frame', injected: true }
        if (!this._capabilityLogged?.[sessionId]) {
            this._logQueue ??= {}
            this._logQueue[sessionId] ??= []
            this._logQueue[sessionId].push([INJECT, entry])
            return
        }
        this._log(INJECT, entry)
        
    },

    /**
     * Pushes a blocked network request onto the queue.
     * The queue is flushed by `_flushNetworkBlocked` after each JS injection log.
     * No-ops if `withConsole` is false.
     * @param {string} url
     * @param {string} type - Electron resource type, e.g. `'script'`, `'xhr'`
     * @returns {void}
     */
    _networkBlocked(url, type) {
        if (!this.withConsole) return
        this._networkBlockedQueue ??= []
        this._networkBlockedQueue.push({
            url,
            resourceType: type
        })
    },

    /**
     * Drains `_networkBlockedQueue` and logs all queued blocked requests in one block.
     * Called automatically after every JS injection entry via `_log`.
     *
     * @returns {void}
     */
    _flushNetworkBlocked() {
        if (!this._networkBlockedQueue?.length) return
        const requests = this._networkBlockedQueue.splice(0)
        this._log('NETWORK REQUESTS BLOCKED', {
            total: requests.length,
            requests
        })
    },

    /**
     * Logs the CDP capability block for a frame session, then flushes any
     * injection entries that were queued before capability was confirmed.
     * No-ops if `withConsole` is false or the session has no registered protocols.
     *
     * @param {boolean} isMain     - `true` for main_frame, `false` for sub_frame
     * @param {boolean} autoAttach - Whether CDP auto-attach is active
     * @param {string}  sessionId  - CDP session ID (`'main'` or hex string)
     * @param {boolean} r          - `true` = fullSet protocols, `false` = subSet
     * @returns {void}
     */
    _sessionLog(isMain, autoAttach, sessionId, r) {
        if (!this.withConsole || !this[sessionId]?.Protocols) return
        this._log(
            `${isMain ? 'MAIN_FRAME' : 'SUB_FRAME'} CAPABILITY`,
            {
                sessionId,
                Capability: r ? 'fullSet' : 'subSet',
                Protocols: this[sessionId].Protocols.map(p => ({
                    Protocol: p[3],
                    Enabled: p[2]
                })),
                AutoAttach: autoAttach,
                Active: [...this.cdpActiveSessionIds],
                Inactive: [...this.sessionIds]
            }
        )
        this._capabilityLogged ??= {}
        this._capabilityLogged[sessionId] = true
        this._logQueue?.[sessionId]?.forEach(([title, log]) => this._log(title, log))
        if (this._logQueue) delete this._logQueue[sessionId]
        
    },
    
    /**
     * Logs the handler ownership state at instance initialization.
     * Shows whether `onBeforeRequest` and `setWindowOpenHandler` are owned
     * by the consumer or by adblock.
     *
     * @returns {void}
     */
    _logListeners() {
        if (this.withConsole)
        this._log('HANDLER INITIALIZATION', {
            setWindowOpenHandler: {
                registered: true,
                withWindowOpenHandler: this.withWindowOpenHandler,
                owner: this.withWindowOpenHandler ? 'consumer' : 'adblock'
            },
            onBeforeRequest: {
                registered: true,
                withBeforeRequest: this.withBeforeRequest,
                owner: this.withBeforeRequest ? 'consumer' : 'adblock'
            },
        })
    }
}

export default Log
