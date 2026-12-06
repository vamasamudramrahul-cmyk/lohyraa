import { describe, expect, it } from "vitest";
import { filterMessageReportQueue, getReportedMessageEvidence } from "./admin-workflow";
import type { Message, MessageReport } from "./types";

const messages: Message[] = [
  { id: "MSG-REPORTED", bookingId: "BK-1", sender: "Provider One", senderId: "P-1", text: "Please review this reported message", time: "now", createdAt: "2026-12-05T10:00:00Z", attachment: { name: "evidence.png", type: "image", dataUrl: "data:image/png;base64,PRIVATE", size: 120 } },
  { id: "MSG-PRIVATE", bookingId: "BK-1", sender: "Hirer One", senderId: "H-1", text: "Unreported private conversation text", time: "now", createdAt: "2026-12-05T10:01:00Z" },
  { id: "MSG-OTHER", applicationId: "APP-2", sender: "Provider Two", senderId: "P-2", text: "Unrelated application conversation", time: "now", createdAt: "2026-12-05T10:02:00Z" },
];
const reports: MessageReport[] = [
  { id: "R-OPEN", messageId: "MSG-REPORTED", reporterId: "H-1", reportedUserId: "P-1", reason: "Inappropriate wording", createdAt: "2026-12-05T10:03:00Z", status: "Open" },
  { id: "R-REVIEWED", messageId: "MSG-MISSING", reporterId: "P-2", reportedUserId: "H-2", reason: "Already reviewed", createdAt: "2026-12-04T10:00:00Z", status: "Reviewed" },
];

describe("Admin reported-message evidence", () => {
  it("returns only the exact message referenced by a report", () => {
    const evidence = getReportedMessageEvidence(reports[0], messages);
    expect(evidence?.messageId).toBe("MSG-REPORTED");
    expect(evidence?.text).toBe("Please review this reported message");
    expect(evidence?.contextLabel).toBe("Booking BK-1");
    expect(evidence?.attachment).toEqual({ name: "evidence.png", type: "image", size: 120 });
    expect(JSON.stringify(evidence)).not.toContain("data:image/png");
    expect(JSON.stringify(evidence)).not.toContain("PRIVATE");
  });

  it("does not expose any message when the report reference is missing", () => {
    expect(getReportedMessageEvidence(reports[1], messages)).toBeUndefined();
  });

  it("filters reports by status and searches linked evidence without listing unreported messages", () => {
    expect(filterMessageReportQueue(reports, messages, "Open").map(report => report.id)).toEqual(["R-OPEN"]);
    expect(filterMessageReportQueue(reports, messages, "All", "reported message").map(report => report.id)).toEqual(["R-OPEN"]);
    expect(filterMessageReportQueue(reports, messages, "Reviewed").map(report => report.id)).toEqual(["R-REVIEWED"]);
    expect(filterMessageReportQueue(reports, messages, "All", "unreported private")).toHaveLength(0);
  });
});
