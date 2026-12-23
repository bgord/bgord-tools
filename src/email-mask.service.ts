import type { EmailType } from "./email.vo";

export class EmailMask {
  static censor(email: EmailType): string {
    const separator = email.lastIndexOf("@");
    const local = email.slice(0, separator);
    const domain = email.slice(separator + 1);

    if (local.length <= 2) return `${"*".repeat(local.length)}@${domain}`;
    return `${local.at(0)}${"*".repeat(local.length - 2)}${local.at(-1)}@${domain}`;
  }
}
