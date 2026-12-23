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
          S.list()
            .id("kalender")
            .title("Kalender")
            .items([
              S.documentTypeListItem("event")
                .title("Händelser")
                .child(
                  S.documentTypeList("event")
                    .title("Händelser")
                    .defaultOrdering([
                      { field: "date", direction: "asc" },
                      { field: "startTime", direction: "asc" },
                    ]),
                ),
              S.documentTypeListItem("recurringEvent").title(
                "Återkommande verksamhet",
              ),
            ]),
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
