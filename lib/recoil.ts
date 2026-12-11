import { atom } from "jotai"
import { atomWithReset } from "jotai/utils"

const accessCode = atomWithReset("")

const alertState = atom({ message: "", warn: false, error: false })

const alertWithLinkState = atom({ message: "", link: "" })

const loadingState = atom(false)

const confirmActionState = atom({ message: "", action: () => {} })

const fileSizeState = atom(0)

const shareTimeState = atom(5)

export {
  accessCode,
  alertState,
  loadingState,
  alertWithLinkState,
  confirmActionState,
  fileSizeState,
  shareTimeState,
}
