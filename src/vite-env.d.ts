import { ElectronAPI } from '../electron/preload'

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
  interface ImportMetaEnv {
  }
  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}

export {}
