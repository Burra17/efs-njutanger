import { CalendarIcon } from "@sanity/icons/Calendar";
import { UsersIcon } from "@sanity/icons/Users";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type { StructureResolver } from "sanity/structure";

// Fixed Swedish menu: Startsida · Kalender · Verksamheter · Inställningar.
export const structure: StructureResolver = (S, context) =>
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
      // Drag-and-drop order; new activities are placed last.
      orderableDocumentListDeskItem({
        type: "activity",
        title: "Verksamheter",
        icon: UsersIcon,
        id: "verksamheter",
        S,
        context,
      }),
      S.divider(),
      S.listItem().singleton("siteSettings").title("Inställningar"),
    ]);

// Placeholder pane until the calendar types exist (#26).
function ComingSoon({ text }: { text: string }) {
  return <p style={{ padding: "1.25rem", margin: 0 }}>{text}</p>;
}
