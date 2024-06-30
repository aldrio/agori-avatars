import { useState } from "react";

import { Preview } from "../app/preview";
import { AvatarDesignData, getRandomAvatarDesignData } from "../avatars";
import { Editor } from "../editor/editor";
import { Layout } from "../layout/layout";

export interface DesignerProps {}

export function Designer() {
  const [design, setDesign] = useState<AvatarDesignData>(() => {
    return getRandomAvatarDesignData();
  });
  const [designGeneration, setDesignGeneration] = useState(0);

  const [undoStack, setUndoStack] = useState<AvatarDesignData[]>([]);
  const [redoStack, setRedoStack] = useState<AvatarDesignData[]>([]);

  const onDesignChange = (d: AvatarDesignData) => {
    setDesign(d);

    // Set undo and redo
    setRedoStack([]);
    setUndoStack([design, ...undoStack].slice(0, 25));
  };

  // set a random avatar
  const randomize = () => {
    onDesignChange(getRandomAvatarDesignData());
    setDesignGeneration(designGeneration + 1);
  };

  // undo
  const undo = () => {
    if (undoStack.length <= 0) {
      return;
    }

    const [newDesign, ...newStack] = undoStack;
    setDesign(newDesign);
    setUndoStack(newStack);
    setRedoStack([design, ...redoStack].slice(0, 25));
  };

  // redo
  const redo = () => {
    if (redoStack.length <= 0) {
      return;
    }

    const [newDesign, ...newStack] = redoStack;
    setDesign(newDesign);
    setRedoStack(newStack);
    setUndoStack([design, ...undoStack].slice(0, 25));
  };

  return (
    <Layout
      preview={
        <Preview
          className="root-transition"
          design={design}
          designGeneration={designGeneration}
          onRandomize={randomize}
          canUndo={undoStack.length > 0}
          canRedo={redoStack.length > 0}
          onUndo={undo}
          onRedo={redo}
        />
      }
      editor={
        <Editor
          design={design}
          onDesignChange={onDesignChange}
          // we want the editor to fit the parent container so we'll use absolute positioning
          // so it doesn't cause the parent to grow
          className="root-transition root-transition-scale absolute top-0 left-0 right-0 bottom-0"
        />
      }
    />
  );
}
