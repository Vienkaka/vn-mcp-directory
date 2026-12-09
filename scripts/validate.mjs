// Validates every registry/*.yaml file and prints all problems at once.
import { loadRegistry } from "./registry.mjs";

const { entries, problems } = await loadRegistry();
if (problems.length > 0) {
  console.error(
    `Danh bạ có ${problems.length} lỗi:\n- ${problems.join("\n- ")}`,
  );
  process.exit(1);
}
console.log(`${entries.length} mục hợp lệ.`);
