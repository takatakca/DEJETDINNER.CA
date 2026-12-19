import type { RestaurantLocation } from "@/config/locations";
import { usePPP } from "@/context/ppp-store";
import { htmlLangFor } from "@/i18n/types";

export function LocationHours({ location }: { location: RestaurantLocation }) {
  const { t, lang } = usePPP();
  if (location.statusNote) return <p>{location.statusNote}</p>;
  if (!location.openingHours)
    return (
      <p>{t("Call for hours", "Appelez pour l’horaire", "Llame para consultar el horario")}</p>
    );
  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const hours = days.map(
    (day) =>
      location.openingHours?.[day]?.map(({ opens, closes }) => opens + "–" + closes).join(", ") ||
      t("Closed", "Fermé", "Cerrado"),
  );
  if (hours.every((range) => range === hours[0])) {
    return (
      <p>
        {t("Every day", "Tous les jours", "Todos los días")} · {hours[0]}
      </p>
    );
  }
  const weekday = new Intl.DateTimeFormat(htmlLangFor(lang), { weekday: "long", timeZone: "UTC" });
  return (
    <ul>
      {days.map((day, index) => (
        <li key={day}>
          {weekday.format(Date.UTC(2024, 0, 1 + index))} · {hours[index]}
        </li>
      ))}
    </ul>
  );
}
