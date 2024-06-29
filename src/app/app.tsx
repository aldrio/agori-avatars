import { useState } from "react";

import { AvatarDesignData, getRandomAvatarDesignData } from "../avatars";
import { Editor } from "../editor/editor";

import { Preview } from "./preview";

/**
 * The main app
 */
export function App() {
  const [design, setDesign] = useState<AvatarDesignData>(() => {
    return getRandomAvatarDesignData();
  });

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
    <div className="w-full h-dvh flex flex-col lg:flex-row-reverse">
      <div className="min-h-[200px] w-full grow flex-1 relative">
        <Preview
          className={"w-full h-full"}
          design={design}
          onRandomize={randomize}
          canUndo={undoStack.length > 0}
          canRedo={redoStack.length > 0}
          onUndo={undo}
          onRedo={redo}
        />
      </div>
      <div className="h-[400px] lg:h-full lg:w-full lg:grow lg:flex-1 overflow-hidden">
        <Editor
          className="w-full h-full"
          design={design}
          onDesignChange={onDesignChange}
        />
      </div>
    </div>
  );
}
