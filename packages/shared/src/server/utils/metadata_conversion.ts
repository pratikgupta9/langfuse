import { parseJsonPrioritised } from "../../utils/json";
import { MetadataDomain } from "../../domain";
import { decrypt } from "../../encryption/encryption";

function safeDecrypt(text: string): string {
  try {
    return decrypt(text);
  } catch {
    return text;
  }
}

export function parseMetadataCHRecordToDomain(
  metadata: Record<string, string>,
): MetadataDomain {
  return metadata
    ? Object.fromEntries(
        Object.entries(metadata ?? {}).map(([key, val]) => [
          key,
          val === null ? null : parseJsonPrioritised(safeDecrypt(val)),
        ]),
      )
    : {};
}
