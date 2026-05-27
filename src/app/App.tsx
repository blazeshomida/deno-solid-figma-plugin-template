import { createSignal, onCleanup, onMount } from 'solid-js'

type PluginMessage = {
  type: 'plugin:ready'
}

function App() {
  const [status, setStatus] = createSignal('Waiting for plugin host')

  onMount(() => {
    const handleMessage = (event: MessageEvent) => {
      const message = event.data?.pluginMessage as PluginMessage | undefined

      if (message?.type === 'plugin:ready') {
        setStatus('Plugin host connected')
      }
    }

    window.addEventListener('message', handleMessage)
    parent.postMessage({ pluginMessage: { type: 'ui:ready' } }, '*')

    onCleanup(() => {
      window.removeEventListener('message', handleMessage)
    })
  })

  return (
    <main>
      <h1>Deno Solid Figma Plugin Template</h1>
      <p>{status()}</p>
    </main>
  )
}

export default App
