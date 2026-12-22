import { CalendarIcon } from "@sanity/icons/Calendar";
import { UsersIcon } from "@sanity/icons/Users";
import type { StructureResolver } from "sanity/structure";

// Fixed Swedish menu: Startsida · Kalender · Verksamheter · Inställningar.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Innehåll")
    .items([
      S.listItem().singleton("homePage").title("Startsida"),
      S.divider(),
      S.listItem()
        .id("kalender")
        .title("Kalender")
        .icon(CalendarIcon)
        .child(
          S.component(() => (
            <ComingSoon text="Här kommer händelserna och den återkommande verksamheten." />
          ))
            .id("kalender")
            .title("Kalender"),
        ),
      S.listItem()
        .id("verksamheter")
        .title("Verksamheter")
        .icon(UsersIcon)
        .child(
          S.component(() => <ComingSoon text="Här kommer verksamheterna." />)
            .id("verksamheter")
            .title("Verksamheter"),
        ),
      S.divider(),
      S.listItem().singleton("siteSettings").title("Inställningar"),
    ]);

// Placeholder pane until the document types exist (#17, #26).
function ComingSoon({ text }: { text: string }) {
  return <p style={{ padding: "1.25rem", margin: 0 }}>{text}</p>;
}
