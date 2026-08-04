import { AnimatePresence, motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

interface PersonEntry {
  id: string;
  name: string;
  role: string;
}

interface LinkedPeopleListProps {
  people: PersonEntry[];
  onRemove: (id: string) => void;
}

export default function LinkedPeopleList({ people, onRemove }: LinkedPeopleListProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-amber-200 bg-white p-4">
        <p className="text-sm font-semibold text-slate-950">Linked people</p>
        <p className="mt-1 text-sm text-slate-600">Automatically collected from the seller and capacity details.</p>
      </div>
      <AnimatePresence initial={false}>
        {people.map((person) => (
          <motion.div
            key={person.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-between gap-4 rounded-3xl border border-amber-200 bg-white p-5 shadow-sm shadow-slate-200/40"
          >
            <div>
              <p className="text-sm font-semibold text-slate-950">{person.name}</p>
              <Badge variant="muted">{person.role}</Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onRemove(person.id)}>
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Remove {person.name}</span>
            </Button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
