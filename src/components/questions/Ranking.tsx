import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { useState } from "react";
import type { Answer } from "../../engine/resultResolver";
import type { RankItem, Test } from "../../engine/types";

interface Props {
  test: Test;
  moodColor: string;
  onAnswer: (a: Answer) => void;
}

function SortableRow({ item, index, moodColor }: { item: RankItem; index: number; moodColor: string }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.key,
  });
  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.7 : 1,
        border: index === 0 ? `3px solid ${moodColor}` : "3px solid transparent",
      }}
      className="capsule-card flex items-center gap-3 bg-white px-4 py-4"
      {...attributes}
      {...listeners}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill font-data text-sm font-bold text-white"
        style={{ background: index === 0 ? moodColor : "rgba(43,37,64,.3)" }}
      >
        {index + 1}
      </span>
      <span className="flex-1 text-[16px] font-medium">{item.label}</span>
      <GripVertical size={18} className="text-ink/30" />
    </div>
  );
}

/** 순서 정하기 — 드래그로 4개 줄세우기, 1순위로 해석 */
export default function Ranking({ test, moodColor, onAnswer }: Props) {
  const [items, setItems] = useState<RankItem[]>(test.items ?? []);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((i) => i.key === active.id);
        const newIndex = prev.findIndex((i) => i.key === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-center text-sm text-ink/55">위로 끌어올릴수록 1순위 — 드래그해서 줄 세워봐</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.key)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2">
            {items.map((item, i) => (
              <SortableRow key={item.key} item={item} index={i} moodColor={moodColor} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        type="button"
        onClick={() => onAnswer(items.map((i) => i.key))}
        className="jelly-btn mt-2 w-full py-4 text-[17px] font-bold text-white"
        style={{ background: moodColor }}
      >
        이 순서로 결과 보기 🎁
      </button>
    </div>
  );
}
