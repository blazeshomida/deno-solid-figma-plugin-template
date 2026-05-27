/// <reference types="@figma/plugin-typings" />

figma.showUI(__html__)

figma.ui.onmessage = (message) => {
  if (message?.type !== 'ui:ready') {
    return
  }

  figma.ui.postMessage({ type: 'plugin:ready' })
}
