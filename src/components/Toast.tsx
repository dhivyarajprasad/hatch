interface Props {
  message: string;
}

export default function Toast({ message }: Props) {
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <div className="bg-stone-800 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg">
        {message}
      </div>
    </div>
  );
}
