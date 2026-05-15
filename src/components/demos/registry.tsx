import { SecureVaultDemo } from "./SecureVaultDemo";
import { SmartNotesDemo } from "./SmartNotesDemo";
import { MedCodifierDemo } from "./MedCodifierDemo";
import { RecipeHubDemo } from "./RecipeHubDemo";
import { SuicideIdeationDemo } from "./SuicideIdeationDemo";
import { PhoneWatchDemo } from "./PhoneWatchDemo";
import { TaskMGRDemo } from "./TaskMGRDemo";
import { TermviewDemo } from "./TermviewDemo";

export const demos: Record<string, React.FC> = {
  securevault: SecureVaultDemo,
  smartnotes: SmartNotesDemo,
  medcodifier: MedCodifierDemo,
  recipehub: RecipeHubDemo,
  suicide: SuicideIdeationDemo,
  phonewatch: PhoneWatchDemo,
  taskmgr: TaskMGRDemo,
  termview: TermviewDemo,
};
