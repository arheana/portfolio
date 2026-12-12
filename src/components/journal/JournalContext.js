import { createContext } from "react"

// artLive: the book is open and no page is turning, so artwork may play its entrance
// openCase(key, fromEl): open a project's case study, growing out of fromEl
export const JournalContext = createContext({ artLive: false, openCase: () => {} })
