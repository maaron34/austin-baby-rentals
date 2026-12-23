/** Building blocks for long pages. Text accepts [label](url) links. */
export type Block =
 | string
 | {points: string[]}
 | {items: string[]}
 | {packs: string[]}
 | {quote: string}
 | {note: string}
 | {table: {head: string[]; rows: string[][]}};
export interface Section {heading: string; blocks: Block[]}
