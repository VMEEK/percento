import { SplitRule } from "./split-rule";


export interface Ministry {
   id: string;
  name: string;
  rules: SplitRule[];
}
