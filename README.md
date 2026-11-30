# Adblock-Electron

An Electron adblocking package built on AdGuard's `tsurlfilter` engine, tested on Electron 41, 42 and 45.

- **No IPC.**
- **No Preload.** 
- **No Hogging Electron Event Handlers.** 
- **Full Cross-Origin and Same-Origin Cosmetic Filtering.**
- **Consumer Controlled Filters Mirror**

<br>

Adblock-Electron lets you decide how it integrates with your application.
<br> 
Network request blocking without claiming ownership of `onBeforeRequest(()=>{})` or `setWindowOpenHandler(()=>{})`. 
<br> 
Cosmetic filtering and script injection to sub_frames and main_frame with no cross-origin restrictions.
<br>

The supplied [adtidy-filter-mirror](https://github.com/gingergeek8192/adtidy-filter-mirror) repository is intended to be cloned by consumer developers who want to maintain their own filter resources rather than depend on the original repository.

A standalone demo application is available at [Adblock-Electron-Demo-App](https://github.com/gingergeek8192/Adbock-Electron-Demo-App) — tested against real-world ad, tracker, and popup-heavy streaming sites with cross-origin iframes.

```bash
git clone https://github.com/gingergeek8192/Adbock-Electron-Demo-App
cd Adbock-Electron-Demo-App
npm install
npm start
```

Adblock-Electron updates every 12 hours by fetching from the fastest-responding of the adtidy-filter-mirror. <br> 
The [adtidy-filter-mirror](https://github.com/gingergeek8192/adtidy-filter-mirror) is maintained for Adblock-Electron's first-run and update redundancy, utilizing four hosts (AdTidy, GitHub, jsDelivr, GitLab) across three independent CDN networks `Qrator`, `Fastly` and `Cloudflare`.<br>

Additional third-party filter list support is planned.<br> Results shown below using Adblock-Electron default configuration

## Test Results  🖥️

<table>
<tr>
<td align="center">Ad Blocker Test</td>
<td align="center">Blockify</td>
<td align="center">Obfuscated</td>
<td align="center">Super Adblock Test</td>
<td align="center">Demo App</td>
</tr>
<tr>
<td align="center"><a href="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/Ad-Blocker-Test.png"><img src="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/Ad-Blocker-Test.png" width="280" height="160"></a></td>
<td align="center"><a href="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/Blockify.png"><img src="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/Blockify.png" width="280" height="160"></a></td>
<td align="center"><a href="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/OBFUSCATED.png"><img src="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/OBFUSCATED.png" width="280" height="160"></a></td>
<td align="center"><a href="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/SUPER-ADBLOCK-TEST.png"><img src="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/SUPER-ADBLOCK-TEST.png" width="280" height="160"></a></td>
<td align="center"><a href="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/Demo-App.png"><img src="https://raw.githubusercontent.com/gingergeek8192/Adblock-Electron/main/docs/Demo-App.png" width="280" height="160"></a></td>
</tr>
<tr>
<td align="center">100% - 130/130</td>
<td align="center">97% - 58/60</td>
<td align="center">94% - 251/267</td>
<td align="center">90% - 440/482</td>
<td align="center">Console - Snapshot</td>
</tr>
</table>


---


<br> <br>

## Adblock Test Logs 📋 🔥

Adblock-Electron `withConsole` Detailed network blocking, pre-frame CSS/JS filter injection and session state logging. Example from [Adblock-Electron-Demo-App](https://github.com/gingergeek8192/Adbock-Electron-Demo-App). 

<details>
<summary><h2>Expand Logging 🤓</h2></summary>

```js

────────────────────────────────────────────────────────────────────────
  HANDLER INITIALIZATION
────────────────────────────────────────────────────────────────────────
{
  setWindowOpenHandler: { registered: true, withWindowOpenHandler: false, owner: 'adblock' },
  onBeforeRequest: { registered: true, withBeforeRequest: false, owner: 'adblock' }
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  MAIN_FRAME CAPABILITY
────────────────────────────────────────────────────────────────────────
{
  sessionId: 'main',
  Capability: 'fullSet',
  Protocols: [
    { Protocol: 'Network', Enabled: true },
    { Protocol: 'DOM', Enabled: true },
    { Protocol: 'Runtime', Enabled: true },
    { Protocol: 'Target', Enabled: true },
    { Protocol: 'Page', Enabled: true }
  ],
  AutoAttach: true,
  Active: [ 'main' ],
  Inactive: []
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  COSMETIC INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'CSS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────


────────────────────────────────────────────────────────────────────────
  SCRIPTLET INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'JS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  COSMETIC INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'CSS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/movies',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  SCRIPTLET INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'JS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/movies',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  NETWORK REQUESTS BLOCKED
────────────────────────────────────────────────────────────────────────
{
  total: 2,
  requests: [
    {
      url: 'https://platform-api.sharethis.com/js/sharethis.js#property=6919e156a804e14d4991f69a&product=inline-share-buttons',
      resourceType: 'script'
    },
    { url: 'https://s10.histats.com/js15_as.js', resourceType: 'script' }
  ]
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  COSMETIC INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'CSS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/movie/1368337',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  SCRIPTLET INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'JS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/movie/1368337',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  NETWORK REQUESTS BLOCKED
────────────────────────────────────────────────────────────────────────
{
  total: 3,
  requests: [
    {
      url: 'https://createlouisville.org/14/ca0843f2a5e7d293c826930890ccf5f5',
      resourceType: 'script'
    },
    {
      url: 'https://tagivi.com/1/9f1c268d58f04723465fe5c884b4cea2',
      resourceType: 'script'
    },
    { url: 'https://s10.histats.com/js15_as.js', resourceType: 'script' }
  ]
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  COSMETIC INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'CSS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/watch/movie/1368337',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  SCRIPTLET INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'JS',
  frameId: '89E567F247610993C145C28B401054C6',
  sessionId: 'main',
  url: 'https://streamzippy.cyou/watch/movie/1368337',
  frame: 'main_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  NETWORK REQUESTS BLOCKED
────────────────────────────────────────────────────────────────────────
{
  total: 3,
  requests: [
    {
      url: 'https://createlouisville.org/14/ca0843f2a5e7d293c826930890ccf5f5',
      resourceType: 'script'
    },
    {
      url: 'https://tagivi.com/1/9f1c268d58f04723465fe5c884b4cea2',
      resourceType: 'script'
    },
    { url: 'https://s10.histats.com/js15_as.js', resourceType: 'script' }
  ]
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  SUB_FRAME CAPABILITY
────────────────────────────────────────────────────────────────────────
{
  sessionId: '9F7B7134B514D5585B865903E0C6FCFD',
  Capability: 'fullSet',
  Protocols: [
    { Protocol: 'Network', Enabled: true },
    { Protocol: 'DOM', Enabled: true },
    { Protocol: 'Runtime', Enabled: true },
    { Protocol: 'Target', Enabled: true }
  ],
  AutoAttach: true,
  Active: [ 'main', '9F7B7134B514D5585B865903E0C6FCFD' ],
  Inactive: []
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  COSMETIC INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'CSS',
  frameId: '6785D89A251BE77E6559321E87F3527A',
  sessionId: '9F7B7134B514D5585B865903E0C6FCFD',
  url: 'https://embed.vidsrc.si/embed/movie/1368337?autoplay=1&ds_lang=en',
  frame: 'sub_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  SCRIPTLET INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'JS',
  frameId: '6785D89A251BE77E6559321E87F3527A',
  sessionId: '9F7B7134B514D5585B865903E0C6FCFD',
  url: 'https://embed.vidsrc.si/embed/movie/1368337?autoplay=1&ds_lang=en',
  frame: 'sub_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  NETWORK REQUESTS BLOCKED
────────────────────────────────────────────────────────────────────────
{
  total: 3,
  requests: [
    {
      url: 'https://createlouisville.org/14/ca0843f2a5e7d293c826930890ccf5f5',
      resourceType: 'script'
    },
    {
      url: 'https://tagivi.com/1/9f1c268d58f04723465fe5c884b4cea2',
      resourceType: 'script'
    },
    { url: 'https://s10.histats.com/js15_as.js', resourceType: 'script' }
  ]
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  SUB_FRAME CAPABILITY
────────────────────────────────────────────────────────────────────────
{
  sessionId: 'E95C10422D5029FE8516C79A81757164',
  Capability: 'fullSet',
  Protocols: [
    { Protocol: 'Network', Enabled: true },
    { Protocol: 'DOM', Enabled: true },
    { Protocol: 'Runtime', Enabled: true },
    { Protocol: 'Target', Enabled: true }
  ],
  AutoAttach: true,
  Active: [ 'main', '9F7B7134B514D5585B865903E0C6FCFD', 'E95C10422D5029FE8516C79A81757164' ],
  Inactive: []
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  COSMETIC INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'CSS',
  frameId: 'D8600195EF48E3A4E7C7FC878E6B5E2F',
  sessionId: 'E95C10422D5029FE8516C79A81757164',
  url: 'https://stellarconductornexus.com/embed/movie/1368337?vs=wlDM3JyFJnBa2tDIKVzKDEqvTzJ7AhHeZm71xbaSgTzB_k8kT1gWtg3tXgG8KMzeli_V8D1BM1BcSFHUZgpNyd99SmeEEaD2aaZy0DiDf7KnNMM2VvwP84X9KSKoR65rzyaXOkMVKadIw35tDiej1Q&autoplay=1&ds_lang=en',
  frame: 'sub_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  SCRIPTLET INJECTION
────────────────────────────────────────────────────────────────────────
{
  type: 'JS',
  frameId: 'D8600195EF48E3A4E7C7FC878E6B5E2F',
  sessionId: 'E95C10422D5029FE8516C79A81757164',
  url: 'https://stellarconductornexus.com/embed/movie/1368337?vs=wlDM3JyFJnBa2tDIKVzKDEqvTzJ7AhHeZm71xbaSgTzB_k8kT1gWtg3tXgG8KMzeli_V8D1BM1BcSFHUZgpNyd99SmeEEaD2aaZy0DiDf7KnNMM2VvwP84X9KSKoR65rzyaXOkMVKadIw35tDiej1Q&autoplay=1&ds_lang=en',
  frame: 'sub_frame',
  injected: true
}
────────────────────────────────────────────────────────────────────────

────────────────────────────────────────────────────────────────────────
  NETWORK REQUESTS BLOCKED
────────────────────────────────────────────────────────────────────────
{
  total: 5,
  requests: [
    {
      url: 'https://embed.vidsrc.si/assets/disable-devtool.js?v=1785879645',
      resourceType: 'script'
    },
    { url: 'https://s10.histats.com/js15_as.js', resourceType: 'script' },
    { url: 'https://pmi.nxu1qz1kfov756.cfd/kjXIERfG32z92/VvMrO', resourceType: 'script' },
    {
      url: 'https://embed.vidsrc.si/cdn-cgi/zaraz/s.js?z=JTdCJTIyZXhlY3V0ZWQlMjIlM0ElNUIlNUQlMkMlMjJ0JTIyJTNBJTIyUGxheWVyJTIyJTJDJTIyeCUyMiUzQTAuMzk3Njg2MTc1NTQ5MTg4MyUyQyUyMnclMjIlM0ExOTIwJTJDJTIyaCUyMiUzQTEyMDAlMkMlMjJqJTIyJTNBNzAyJTJDJTIyZSUyMiUzQTEyNDYlMkMlMjJsJTIyJTNBJTIyaHR0cHMlM0ElMkYlMkZlbWJlZC52aWRzcmMuc2klMkZlbWJlZCUyRm1vdmllJTJGMTM2ODMzNyUzRmF1dG9wbGF5JTNEMSUyNmRzX2xhbmclM0RlbiUyMiUyQyUyMnIlMjIlM0ElMjJodHRwcyUzQSUyRiUyRnN0cmVhbXppcHB5LmN5b3UlMkYlMjIlMkMlMjJrJTIyJTNBMjQlMkMlMjJuJTIyJTNBJTIyVVRGLTglMjIlMkMlMjJvJTIyJTNBMCUyQyUyMnElMjIlM0ElNUIlNUQlN0Q=',
      resourceType: 'script'
    },
    {
      url: 'https://4zc561.65z9cgbzjzicvf.rest/k2uIWfJ9wMt6KX/VvMrO',
      resourceType: 'script'
    }
  ]
}
────────────────────────────────────────────────────────────────────────


```

</details>

<br><br>

## 🔒 Recommended `webPreferences`

Adblock-Electron injects cosmetic CSS and JS into every frame, including cross-origin iframes. Locked-down guest window:

```js

webPreferences: {
  sandbox: true,
  contextIsolation: true,
  nodeIntegration: false,
  webSecurity: true,
  // no preload required
}

```

 Enabling `nodeIntegration` or `nodeIntegrationInSubFrames` gives untrusted frames access to Node, which allows remote code execution from any site or ad frame.

<br>

## ⚡ API Introduction

To filter network requests without taking ownership of key Electron event handlers, Adblock-Electron binds handlers to the class instance. 

<br> 

Event handlers are then exposed to the consumer application **on** the Adblock Object ...

- `Adblock.setWindowOpenHandler({})`

...or as a **callback** via a **listener registered** on the Adblock Object ...

- `Adblock.onBeforeReady(blocker => blocker.onBeforeRequest(()=>{}))`

The availability of event handlers depends on the configuration specified during `createAdblock({...})` instantiation and the lifecycle of the class instance.

<br>

Adblock-Electron's initialization API is therefore primarily event-driven. 

<br>


❗ **Event-driven:** 
<br> 
`setResources({})` → `createReady(()=>{})` → `createAdblock({})` → <br> `onBeforeReady(()=>{})` → `setWindowOpenHandler(()=>{})` → `urlReady(()=>{})`

<br>

The Adblock `tsurlfilter` engine must be initialized before Adblock instantiation.
<br>

## Initialize `tsurlfilter` Adblock-Engine `setResources({})`

### ⚙️ Options

- Specific filter group IDs `withGroups` (default all groupIds), 
- Language: `withLanguageSpecific` (default English)
- Consumer-controlled filter mirror `withCloneMirror`  Accepts an account (user-name) and optIns array specifying enabled providers [`GITHUB`, `GITLAB`, `JSDELIVR`]
<br>


<details> 
<summary>Supported language codes</summary> 

Codes come from the `languages` field of AdTidy's `filters.json` (non-deprecated filters, Nov 2026) and may change.

| Code | Language | Code | Language |
|---|---|---|---|
| `ar` | Arabic | `ko` | Korean |
| `bg` | Bulgarian | `lt` | Lithuanian |
| `cs` | Czech | `lv` | Latvian |
| `da` | Danish | `mk` | Macedonian |
| `de` | German | `nl` | Dutch |
| `es` | Spanish | `no` | Norwegian |
| `et` | Estonian | `pl` | Polish |
| `fa` | Persian | `ps` | Pashto |
| `fi` | Finnish | `pt` | Portuguese |
| `fo` | Faroese | `ru` | Russian |
| `fr` | French | `sk` | Slovak |
| `he` | Hebrew | `sr` | Serbian |
| `hi` | Hindi | `sv` | Swedish |
| `hr` | Croatian | `tg` | Tajik |
| `hu` | Hungarian | `th` | Thai |
| `id` | Indonesian | `tr` | Turkish |
| `is` | Icelandic | `uk` | Ukrainian |
| `it` | Italian | `vi` | Vietnamese |
| `ja` | Japanese | `zh` | Chinese |

</details>

<details>
<summary>Supported filter groups</summary>

Group names are case-insensitive. An invalid name throws an error listing the supported values.

| Group | Description |
|---|---|
| `AdBlocking` | Blocks ads |
| `Privacy` | Blocks trackers |
| `SocialWidgets` | Blocks social media elements, such as Like and Share buttons |
| `Annoyances` | Blocks cookie notices, in-page popups and similar |
| `Security` | Blocks phishing and malicious websites |
| `Other` | Miscellaneous filters that fit no other group |
| `Language` | Language-specific filters, selected by `withLanguageSpecific` |

</details>
<br>

Calling `setResources()` without arguments defaults `withGroups` to all filter groups and `withLanguageSpecific` to English.
```js

Adblock.setResources() // without args builds with defaults as below

Adblock.setResources({
    withLanguageSpecific: "en", // default English
    withGroups: [
        "AdBlocking",
        "Privacy",
        "SocialWidgets",
        "Annoyances",
        "Security",
        "Other",
        "Language"
    ], // default all filter list groupIds included

    withCloneMirror: { 
      account: 'your-username', // details on adtidy-filter-mirror
      optIns: [
          `JSDELIVR`,
          `GITLAB`,   
          `GITHUB`,  
      //  `ADTIDY` — included by default
      ]
  }
})

```

Calling `setResources()` at the earliest opportunity is advised
```js

// electron event
// app.whenReady().then(() => {

  Adblock.setResources()

// })

```

```js

Adblock.setResources({

    withGroups: [
        "AdBlocking",  // group names are case-insensitive
        "Annoyances",  // ✓ valid
        // "Annoyance" // ✗ invalid: throws and lists the supported group names
        "Security",
        "Language"
    ]
})

```


<br>
## ⚡ Creating Adblock Instance `createAdblock({...})`

- 🚨 Note: 
  <br>
  Adblock `Object` refers to the global Object exposing the Adblock-Electron API
  <br>
  Adblock `instance` refers to the ad blocking / filtering `class` instance


 

### ⚙️ Options

- Mandatory `webContents` instance (looked up via `webContents.id`)
- Setting `withBeforeRequest: true` registers `onBeforeReady(()=>{})` on the Adblock Object
- Setting `withWindowOpenHandler: true` registers `setWindowOpenHandler(()=>{})` on the Adblock Object

<br>

<details>
<summary>createAdblock options 📋 💬 </summary>

| Name | Type | Default | Description |
|---|---|---|---|
| `webContents` | `Electron.WebContents` | - | Target to attach to |
| `withBeforeRequest` | `boolean` | `false` | `true`: consumer owns `onBeforeRequest(()=>{})` via `onBeforeReady(()=>{})` |
| `withWindowOpenHandler` | `boolean` | `false` | `true`: consumer decides window opens via `setWindowOpenHandler(()=>{})` |
| `withAllowIncludesArray` | `string[]` | `[]` | URL substrings allowed. Takes priority over `withBlockIncludesArray`. |
| `withBlockIncludesArray` | `string[]` | `['devtools', 'devtool']` | URL substrings blocked. |
| `withAutoAttachFilter` | `Object[]` | `workers` | Attachment types excluded from interception. Defaults to `service_worker`, `shared_worker`, and `worker`. |
| `withConsole` | `boolean` | `false` | Diagnostic console output. |

<br>

<h2>Evolution of createAdblock options</h2>

Adblock-Electron originated from a practical requirement: removing advertising, trackers, and intrusive pop-ups from streaming sites while providing the ability to inspect their source.<br>
Many streaming sites employ techniques intended to interfere with developer tools, including debugger traps, execution pauses, console manipulation, and scripts designed to detect DevTools activity.<br>
Adblock-Electron incorporates mechanisms to counteract this interference, including automatic debugger resumption, protection against console clearing, and targeted blocking of DevTools-related scripts and requests.<br>
These requirements directly influenced several of the available configuration options, particularly `withBlockIncludesArray`. The related `withAutoAttachFilter` option was also shaped by these requirements to ensure the package targets the correct frame types.<br>
What began as a solution to a specific problem evolved into an independent adblocking implementation for Electron, with network filtering, cross-origin cosmetic filtering, and script injection.

</details>

<br>

Instantiating Adblock with `createAdblock({...})` on the `createReady(()=>{})` event:

## Minimal configuration

Supply the mandatory webContents argument and let Adblock-Electron apply its defaults.

```js

// Default config passing the mandatory webContents argument only ...
Adblock.createReady(() => 
    Adblock.createAdblock({
        webContents: win.webContents
    })
)

```

### The equivalent configuration with all defaults declared explicitly:

```js

Adblock.createReady(() =>
    Adblock.createAdblock({
        webContents: win.webContents,
        withAllowIncludesArray: [],
        withBlockIncludesArray: ["devtools", "devtool"], // Blocks 
        withBeforeRequest: false,
        withWindowOpenHandler: false,
        withAutoAttachFilter: [ // Stops Adblock-Electron targeting workers.
            { type: "service_worker", exclude: true },
            { type: "shared_worker", exclude: true },
            { type: "worker", exclude: true },
        ],
        withConsole: true
    })
)

```

<br>

The Adblock class can be instantiated once the `createReady(()=>{})` event has fired.<br> 
If `createReady(()=>{})` has not been registered, `isReady()` can be called. It returns `true` if the engine is ready, or `false` if the event is pending.

```js

if (Adblock.isReady()) {
    // Engine ready
    // createAdblock({...})
} else {
    Adblock.createReady(() => {
        // Listener for engine ready state event
        // createAdblock({...})
    })
}

``` 
<br>

## `onBeforeRequest(()=>{})`


Instantiating the Adblock class setting `withBeforeRequest: true` binds Electron's `onBeforeRequest(()=>{})` listener to the Adblock class instance and the `onBeforeReady(()=>{})` event listener is made available to the consumer on the Adblock Object.
The registered event listener fires and passes `onBeforeRequest(()=>{})` to the consumer as a callback.

❗ Adblock's `onBeforeReady(()=>{})` can only be registered after `createReady(()=>{})` has fired and `createAdblock({ withBeforeRequest: true })` is called.

```js

Adblock.onBeforeReady(
  win.webContents, 

  (blocker) => {
    blocker.onBeforeRequest({ urls: ['http://*/*', 'https://*/*'] },
        ({ url, resourceType }, cb) => {

            // app-specific priority logic 
            // if (myPriorityCheck(url)) { return cb({...}) }

            if (blocker.match(url, resourceType)) 
                return cb({ cancel: true })

            // app-specific logic on filtered requests
            // if (mySecondaryCheck(url)) { return cb({...}) }

            return cb({})
        }
    )

})

```
<br>

## `setWindowOpenHandler(()=>{})`

Adblock-Electron dynamically exposes its `setWindowOpenHandler(()=>{})` method on the Adblock global object. This provides consumer-managed access to Electron's window-opening handler.

❗ `setWindowOpenHandler(()=>{})` is only available when the Adblock class is instantiated with `withWindowOpenHandler: true`.

The callback receives an `openWindow(boolean)` method for setting the window-opening decision:

- `openWindow(true)` — allows window creation (`{ action: "allow" }`)
- `openWindow(false)` — denies window creation (`{ action: "deny" }`)

The consumer has full control over the window-opening decision and can implement their own policies using the details supplied by Electron, including URL comparisons, referrer validation, or any combination of custom conditions.

This handler is intended for consumer-defined window-opening policies. It does not invoke AdGuard's URL matching engine.

<br>

---

**Using custom conditions**

```js

Adblock.setWindowOpenHandler(
    win.webContents,

    (blocker, { url, referrer }) => {

        blocker.openWindow(
            url !== 'about:blank' &&
            url === myURL &&
            referrer.url === mySafeReferrer
        )

    }
)

```

---
<br>

## `urlReady(()=>{})` 🚀

The last event to fire is `urlReady(()=>{})`; at this point, we're about to block some ads 🚫

```js

  Adblock.urlReady(win.webContents, () => 

    win.webContents.loadURL(url)
      .then(() => win.webContents.openDevTools())
      .catch(() => {});

  );

```

<br>

## `onResourceError(()=>{})` — Resource errors and recovery

Adblock-Electron uses multiple resource hosts with automatic fallback and recovery. Individual endpoint failures are handled internally wherever possible.

`onResourceError()` exposes resource failures that may require host-application awareness.

The callback receives:

| Property | Description |
|---|---|
| `err` | The originating error |
| `code` | Resource error identifier |
| `percentage` | Percentage of the required filter resources available from cache (0–100) |

### Error codes

| Code | Description |
|---|---|
| `RESOURCE_DOWNLOAD` | Required filter resources could not be downloaded. Adblock can still proceed using available cached resources. |
| `RESOURCE_OFFLINE` | Resource hosts are unreachable and offline status has been confirmed. |
| `WRITE_PERMISSION` | Filesystem permissions prevent writing the resource cache. Adblock can continue using downloaded resources; caching can resume when permissions are available. |

### `forceReady()` — Continue without available resources

If no usable resources are available, the application can call `Adblock.forceReady()` to force engine initialisation to proceed with an empty engine.

This prevents resource availability from indefinitely holding up application startup.

**This is a temporary fallback, not a permanent degraded state.**

When resources become available again, Adblock-Electron resumes downloading the filter lists, builds the complete engine and hot-swaps it into the running package.

Existing Adblock instances can therefore recover without requiring application reinitialisation.

### Example

```js
Adblock.onResourceError(({ err, code, percentage }) => {

    if (code === 'RESOURCE_DOWNLOAD') {
        console.warn('Filter download failed:', percentage + '% available')

        // Allow startup with an empty engine if necessary.
        Adblock.forceReady()
    }

    if (code === 'RESOURCE_OFFLINE') {
        console.warn('Filter resources unavailable:', percentage + '% available')

        // Application can decide whether to proceed immediately.
        Adblock.forceReady()
    }

    if (code === 'WRITE_PERMISSION') {
        console.warn('Unable to write filter cache')
    }

})
```

`forceReady()` is primarily a recovery mechanism for situations where neither remote resources nor a usable local cache are available.

For applications using a consumer-hosted mirror, this situation should be uncommon. The supplied [adtidy-filter-mirror](https://github.com/gingergeek8192/adtidy-filter-mirror) provides multiple delivery sources and CDN redundancy to reduce the likelihood of resource unavailability.

Resource failures are therefore non-fatal to the host application, and temporary engine initialisation does not prevent eventual recovery to the complete filter engine.


## Quick start

```js

    Adblock.setResources()

    Adblock.createReady(() => {

    Adblock.createAdblock({
        webContents: win.webContents,
        withConsole: true
    })

    Adblock.urlReady(
      win.webContents, () => 
        win.webContents.loadURL(url)
        .catch(
          (e) => console.log(e)
        )
      )
    })
```

<br>

## Quick start with handlers

```js

Adblock.createReady(() => {

  Adblock.createAdblock({
      webContents: win.webContents
      withBeforeRequest: true,
      withWindowOpenHandler: true,
      withConsole: true
  })

  Adblock.onBeforeReady( 
    win.webContents, (blocker) => {
          blocker.onBeforeRequest({ urls: ["http://*/*", "https://*/*"]  }, 
          ({ url, resourceType }, cb) => {
              if (blocker.match(url, resourceType)) 
                  return cb({ cancel: true })
              cb({})
          }
      )
  })

  Adblock.setWindowOpenHandler(
    win.webContents, 
      (blocker, { url, referrer }) => blocker.openWindow(false)
  )

  Adblock.urlReady(win.webContents, () => 
    win.webContents.loadURL(url)
      .then(() => win.webContents.openDevTools())
      .catch((e) => {})
  )
})

```