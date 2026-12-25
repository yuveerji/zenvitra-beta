"use client";

import React from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { EmailBlock } from "@/types/email";
import { GripVertical, Trash2, Copy, Eye } from "lucide-react";

function SortableItem({
  block,
  isSelected,
  onSelect,
  onDuplicate,
  onDelete,
}: {
  block: EmailBlock;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : 1,
    opacity: isDragging ? 0.75 : 1,
  };

  const blockTypeLabels: Record<string, string> = {
    hero: "Hero Banner",
    heading: "Section Heading",
    text: "Body Text",
    greeting: "Personalised Salutation",
    image: "Image Showcase",
    appointment: "Appointment Dossier",
    benefits: "Benefits Card",
    award: "Award Honors",
    schedule: "Event Schedule",
    committee: "Committee Brief",
    profile: "Delegate Profile",
    button: "Action Button (CTA)",
    twocolumn: "Two-Column Layout",
    pdf_attachment: "Attached PDF Reference",
    divider: "Gold Divider",
    social: "Social Media Links",
    footer: "Sovereign Footer",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center justify-between gap-2 p-2.5 rounded-lg border transition-all text-xs ${
        isSelected
          ? "bg-[#2A2B34] border-[#D8BD83] text-[#F4EAD8] shadow-md shadow-black/40"
          : "bg-[#1E1F26] border-[#31323C] text-[#C6C1B7] hover:border-[#4B4C5A] hover:bg-[#23242D]"
      }`}
    >
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 text-[#8A857D] hover:text-[#D8BD83] transition-colors rounded"
          aria-label="Reorder block"
          title="Drag to reorder"
        >
          <GripVertical className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onSelect(block.id)}
          className="flex-1 text-left truncate font-medium flex items-center gap-2"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isSelected ? "bg-[#D8BD83]" : "bg-[#545564]"
            }`}
          />
          <span className="truncate">{blockTypeLabels[block.type] || block.type}</span>
        </button>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDuplicate(block.id);
          }}
          className="p-1 text-[#8A857D] hover:text-[#F4EAD8] rounded transition-colors"
          title="Duplicate block"
        >
          <Copy className="w-3 h-3" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(block.id);
          }}
          className="p-1 text-[#8A857D] hover:text-red-400 rounded transition-colors"
          title="Delete block"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

export function SortableEmailBlocks({
  blocks,
  selectedId,
  onChange,
  onSelect,
  onDuplicate,
  onDelete,
}: {
  blocks: EmailBlock[];
  selectedId: string | null;
  onChange: (blocks: EmailBlock[]) => void;
  onSelect: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = blocks.findIndex((item) => item.id === active.id);
    const newIndex = blocks.findIndex((item) => item.id === over.id);

    if (oldIndex !== -1 && newIndex !== -1) {
      onChange(arrayMove(blocks, oldIndex, newIndex));
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-1.5">
          {blocks.map((block) => (
            <SortableItem
              key={block.id}
              block={block}
              isSelected={selectedId === block.id}
              onSelect={onSelect}
              onDuplicate={onDuplicate}
              onDelete={onDelete}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
