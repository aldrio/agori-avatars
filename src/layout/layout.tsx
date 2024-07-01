export interface LayoutProps {
  preview: React.ReactNode;
  editor: React.ReactNode;
}

export function Layout({ preview, editor }: LayoutProps) {
  return (
    <div className="w-full h-full min-h-dvh flex flex-col desktop:grid desktop:grid-cols-2">
      <div className="relative min-h-[200px] grow desktop:order-2 h-full">
        {/* the preview should not affect the layout of the page so position it absolutely */}
        <div className="absolute bottom-0 left-0 right-0 top-0">{preview}</div>
      </div>
      <div className="relative min-h-[400px] shrink desktop:order-1 h-full">
        {editor}
      </div>
    </div>
  );
}
