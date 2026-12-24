/* Classes the visitor keeps in their own week, stored on the device. */
import { useCallback } from "react";
import { CLASSES } from "../data/timetable";
import { useStored } from "./useStored";

const known = (value) => (Array.isArray(value) ? value.filter((id) => CLASSES.some((item) => item.id === id)) : null);

export function useWeek() {
  const [saved, setSaved] = useStored("fitnessgym-week", [], known);
  const toggle = useCallback((id) => setSaved((old) => (old.includes(id) ? old.filter((item) => item !== id) : [...old, id])), [setSaved]);
  return [saved, toggle, setSaved];
}
