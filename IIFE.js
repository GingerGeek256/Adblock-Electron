/**
 * Existing injected style nodes are deliberately removed and replaced rather a rejecting by early return. 
 * AdGuard cosmetic rules are not exclusively domain-based; rules can be URL/path-specific.
 * Injections are gated in Manager.js, which prevents excessive / duplicate injection. 
 * This arrangement was chosen as a CMA rather than requirement - since CSS is injected once for SPA(s). 
 * CSP is not an issue for scriptlet injections since any injected JS is attached to the global Object. 
 * 
 * Injected STYLE nodes are trackable by attribute - dynamic frameIds  
 */
const IIFE = {
    style(css, id, f, s) {
        this.log('CSS', f, s)
        return (
            `(() => {
                globalThis.agStyles = {
                    runStyle() {
                        const old = document.querySelector('[data="${id}"]')
                        if (old) old.remove()
                        const s = document.createElement('style')
                        s.setAttribute('data', '${id}')
                        s.textContent = ${JSON.stringify(css)};
                        (document.head || document.documentElement).appendChild(s)
                        ${this.withConsole ? "console.log('attached AG CSS')" : ""}
                    }
                }
                agStyles.runStyle()
            })()`
        )
    },
    script(scripts, _, f, s) {
        this.log('JS', f, s)
        return (
            `(()=> {
                if (globalThis.agJS) return
                globalThis.agJS = ${JSON.stringify(scripts)}; 
                eval(globalThis.agJS);
                ${this.withConsole ? "console.log('attached AG JS')" : ""}
            })()`
        )
    }
};
export default IIFE