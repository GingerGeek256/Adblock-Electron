const Inject = {
  // Initially implemented with createStyleSheet and setStyleSheetText. 
  // The implementation introduced empty or phantom duplicates. 
  // Due to styleSheet id tracking requirement the implementation was not investigated or developed further.
  // Instead, appending a STYLE node to the Document HEAD using frameId as a trackable unique data attribute means easy
  // style update without fixed data attributes.
  /**
   * Dispatches injection to the target frame.
   * @param {'nodes'|'styles'|'scripts'} type
   * @param {string} toInject - IIFE string to evaluate
   * @param {string} [sessionId='main'] - CDP session ID; `'main'` targets the main frame
   * @returns {Promise<void>}
   */
  async _agInject(type, toInject, sessionId = "main") {
    return {
      ['nodes']: async () => {
        await this.evaluate(
          toInject,
          sessionId,
        ).catch((e) => console.log(`adblock inject error:`, { e }));
      },
      ["styles"]: async () => {
        await this.evaluate(
         toInject,
          sessionId,
        ).catch((e) => console.log(`adblock inject error:`, { e }));
      },
      ["scripts"]: async () => {
        await this.evaluate(
          toInject,
          sessionId,
        ).catch((e) => console.log(`adblock inject error:`, { e }));
      },
    }[type](toInject, sessionId);
  },
  /**
   * Dispatches style and script for injection.
   * Alpha-chars of `frameId` are used as UID data-attribute .
   * @param {{ css: string, js: string }} result - AdGuard cosmetic filter result
   * @param {string} frameId - frame ID
   * @param {string} sessionId - session ID
   * @returns {void}
   */
  _injections(result, frameId, sessionId) {
    const id = String(frameId).replace(/[0-9]/g, '')
    for (const [k, v] of 
      [
        ["styles", this.style(result.css, id, frameId, sessionId)],
        ["scripts", this.script(result.js, id, frameId, sessionId)]]
      )
      void this._agInject(k, v, sessionId); 
  },
  /**
   * Injects cosmetic rules into main frame.
   * @param {{ css: string, js: string }} result
   * @param {string} frameId
   * @param {string} sessionId
   * @returns {void}
   */
  _agMainFrame(result, frameId, sessionId) {
    if (!result) return
    this.mainLoadEvent = true
    this._injections(result, frameId, sessionId)
  },
  /**
   * Injects cosmetic rules into child frames.
   * @param {{ css: string, js: string }} result
   * @param {string} frameId
   * @param {string} sessionId
   * @returns {void}
   */
  _agSubFrame(result, frameId, sessionId) {
    if (!result) return
    this._injections(result, frameId, sessionId)
  }
};
export default Inject;